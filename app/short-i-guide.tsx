import './short-i-guide.css';
import {speak} from './words';
import {publicAsset} from '../lib/public-runtime';
const groups=[['-in','pin','tin','fin','bin'],['-it','sit','hit','fit'],['-ip','lip','dip'],['-ig','pig','dig','big']];
export default function ShortIGuide(){
 return <section className="short-i-guide" aria-label="Short i word families"><div><strong>Short i · /ɪ/</strong><span>Say the sound. Blend the word. 发 /ɪ/ 音，拼读单词。</span></div><div className="short-i-families">{groups.map(([ending,...words])=><div className="short-i-family" key={ending}><b>{ending}</b><div>{words.map(word=><button key={word} onClick={()=>speak(word,'lesson-audio/act3-u3-extra-clear-20261206/'+word+'.mp3')} aria-label={'Listen to '+word}>{word} 🔊</button>)}</div></div>)}</div><details><summary>See the picture chart 查看图片词表</summary><img loading="lazy" src={publicAsset('lessons/act3-u3-extra/short-i-families.jpg')} alt="Short i word families: pin, tin, fin, bin; sit, hit, fit; lip, dip; pig, dig, big"/></details></section>
}
