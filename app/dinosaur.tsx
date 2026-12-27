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
 const [light,shadow,ink,crest]={
 orange:['#ffda71','#ec6433','#8b3d29','#ec5037'],green:['#a8ee86','#169e86','#155b60','#138a79'],
 blue:['#9bedff','#3270d1','#243f83','#395dc4'],purple:['#e9c1ff','#7750ce','#51347e','#7542b1'],pink:['#ffc1bc','#de4978','#942e59','#da3871']
 }[d.color];
 const gradient=(id:string,...stops:string[])=><linearGradient id={id} x2="0.22" y2="1">{stops.map((s,i)=><stop key={i} offset={i/(stops.length-1)} stopColor={s}/>)}</linearGradient>;
 const eye=(x:number,y:number,r:number)=><g transform={'translate('+x+' '+y+') scale('+r+')'}>
 <ellipse rx="16" ry="21" fill="white" stroke={ink} strokeWidth="2"/>
 <ellipse cx="2" cy="1" rx="13" ry="18" fill="#302039"/>
 <path d="M-8 9Q2 15 12 8Q5 24-8 9" fill="#ab6046"/>
 <circle cx="-2" cy="-7" r="5.4" fill="#fff"/><circle cx="8" cy="3" r="2.7" fill="#fff"/>
 <path d="M-13-26q7-7 16-4" fill="none" stroke={ink} strokeWidth="3.5"/>
 </g>;
 const foot=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>
 <path d="M-18-18Q-24-10-22 3Q-21 12 15 9C34 9 32-12 15-12L12-17" fill={shadow}/>
 {[-7,5,17].map(v=>has('claws')?<path key={v} transform={'translate('+v+' 0)'} d="M-6 6Q-3-13 8 7Z" fill="#fff9da" strokeWidth="1.6"/>:<path key={v} transform={'translate('+v+' 0)'} d="M0 8q-2-5 2-8" fill="none" strokeWidth="1.5"/>)}
 </g>;
 return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 310" width="440" height="310" role="img" aria-label={describe(d).join(' ')}>
 <defs>
 {gradient('sky','#93e1ef','#fff8d7','#fff2c3')}{gradient('skin',light,c,shadow)}
 {gradient('cream','#fffce4','#ffe19c')}{gradient('fern','#64d7a7','#138780')}
 {gradient('ground','#b5e28a','#ffefb4')}
 </defs>
 <rect width="440" height="310" fill="url(#sky)"/>
 <circle cx="87" cy="67" r="44" fill="#fff" opacity=".33"/><circle cx="87" cy="67" r="36" fill="#fff0a6"/>
 <path fill="#fff" opacity=".92" d="M0 90Q13 64 34 75C43 42 83 50 84 77Q106 66 123 95H0M344 65Q351 49 370 52C377 19 416 26 419 50Q432 45 440 51V68Z"/>
 <path fill="#93d8c8" d="M0 133Q32 99 77 153T198 166L284 191Q321 155 346 172Q413 91 440 117V250H0"/>
 <path fill="#61c7ab" d="M0 162Q53 139 91 203T263 205Q362 201 440 147V270H0"/>
 <path fill="url(#ground)" d="M0 210Q220 180 440 215V310H0Z"/>
 <path fill="#fff0bb" d="M37 280Q104 233 270 243T440 291V310H0Z"/>
 {['translate(0 300)','translate(440 273) scale(-1 1.25)'].map(t=><g key={t} transform={t} fill="url(#fern)">
 <path d="M0 14V-119Q28-104 23-65Q47-123 64-106Q76-92 38-52Q93-81 79-48Q74-37 40-25Q95-41 107 16Z"/>
 <path d="M10 8L51-92M10 8L72-47" stroke="#baf292" strokeWidth="2" fill="none"/></g>)}
 {[[114,277],[369,284],[337,250],[95,219],[48,250]].map(([x,y])=><g key={x} transform={'translate('+x+' '+y+')'}>{[0,72,144,216,288].map(a=><ellipse key={a} transform={'rotate('+a+')'} cy="-5" ry="5" rx="3.6" fill="white"/>)}<circle r="3.6" fill="#ffae35"/></g>)}
 <ellipse cx="226" cy="269" rx={d.size==='big'?119:70} ry="13" fill="#a57138" opacity=".21"/>
 <g transform={d.size==='small'?'translate(90 107) scale(.6)':''} stroke={ink} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="url(#skin)">
 {has('tail')&&<g><path d="M86 207l-4-13q0-6 7-3l15 19 4-15q3-5 8 0l10 16" fill={crest}/><path d="M188 197Q104 229 62 178Q49 162 48 184Q59 275 196 251Z"/>
 <path d="M64 206Q100 247 177 233L173 249Q95 252 64 206" fill="#ffe39d" stroke="none"/>
 </g>}
 <path d="M253 191Q284 200 292 178C304 157 327 189 298 212Q284 226 266 221" fill={shadow}/>
 {foot(262,255)}
 <path d="M154 182Q121 158 154 147Q139 118 174 129Q171 102 201 121L221 170Z" fill={crest}/>
 <path d={long?'M154 241Q129 176 190 157Q215 149 214 99L271 100Q263 139 276 187Q296 252 225 258Q170 262 154 241Z':'M150 221Q143 148 218 135Q280 128 284 205Q286 260 213 257Q166 256 150 221Z'}/>
 <path d="M218 164Q261 132 277 197Q292 247 236 253Q196 257 204 210Z" fill="url(#cream)" stroke="none"/>
 <path d="M232 209q17 6 40-1M231 227q15 6 33 0" fill="none" stroke="#efbc70" strokeWidth="2"/>
 <path d="M163 216C133 218 127 261 165 259L193 249Q203 229 181 219" fill="url(#skin)"/>
 {foot(181,263)}
 <path d="M184 175Q180 207 211 219C233 229 243 202 226 197L211 185" fill="url(#skin)"/>
 {has('wings')&&<g><path d="M182 186Q179 122 86 106Q67 105 80 124L102 149Q116 202 182 186Z" fill={light}/>
 <path d="M175 183Q151 129 85 116Q95 154 118 157Q112 171 139 171Q140 186 175 183Z" fill="url(#cream)" strokeWidth="2.5"/>
 <path d="M117 156l30 6M139 171l14 0" stroke={ink} strokeWidth="2" opacity=".6"/></g>}
 <g transform={long?'translate(0 -13) scale(1 .92)':''}>
 <path d="M190 85Q152 55 194 55Q170 23 219 40Q216 13 251 38Q275 14 283 52Z" fill={crest}/>
 <path d="M174 112C171 56 215 33 267 42Q326 47 330 107Q356 139 318 159C272 186 176 175 174 112Z"/>
 {has('horns')&&<path d="M197 72Q176 20 193 32L233 54Q228 71 197 72ZM283 49L308 29Q319 24 310 65Q294 67 283 49Z" fill="url(#cream)"/>}
 <g stroke="none">
 <path d="M218 61Q243 44 269 52" fill="none" stroke="white" strokeWidth="6" opacity=".42"/>
 {eye(225,103,1)}{eye(306,97,.84)}
 <ellipse cx="210" cy="132" rx="15" ry="8" fill="#ff797e" opacity=".82"/>
 <circle cx="201" cy="131" r="2" fill="#fff4cf"/><circle cx="209" cy="128" r="2.4" fill="#fff4cf"/>
 </g>
 <path d="M241 141Q240 115 271 112Q354 95 348 136Q343 166 282 170Q248 169 241 141Z" fill="url(#cream)" strokeWidth="2.4"/>
 <path d="M263 137Q289 143 326 132Q299 184 263 137Z" fill="#6c273b" strokeWidth="2.3"/>
 <path d="M279 152Q292 144 306 154Q294 163 279 152" fill="#ff8690" stroke="none"/>
 {has('teeth')&&<path d="M265 138L277 151L282 140L291 152L297 139L308 149L314 136Q289 142 265 138Z" strokeWidth="1.4" fill="white"/>}
 <path d="M280 124l2 2M317 121l-2 2" strokeWidth="5"/>
 </g></g>
 </svg>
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
export default function Dinosaur({onFinish}:{onFinish?:()=>void}={}){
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
 <button className="go" onClick={onFinish??(()=>window.dispatchEvent(new CustomEvent('wordquest-exercise-finished',{detail:{kind:'exercise'}})))}>Finish 完成</button></>:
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
