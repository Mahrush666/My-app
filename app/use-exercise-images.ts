'use client';
import {useEffect,useState} from 'react';
import {publicAsset,publicAssetPath} from '../lib/public-runtime';
import {loadExerciseImage} from '../lib/exercise-image-loader';
type ImageState={key:string;status:'loading'|'ready'|'failed';sources:Record<string,string>};
export function useExerciseImages(paths:(string|undefined)[],cached?:ReadonlyMap<string,{url:string}>){
 const key=JSON.stringify([...new Set(paths.filter((path):path is string=>Boolean(path)))]);
 const [state,setState]=useState<ImageState>({key:'',status:'loading',sources:{}});
 useEffect(()=>{
  const controller=new AbortController(),items=JSON.parse(key) as string[];
  if(!items.length)return;
  void Promise.all(items.map(async path=>[path,await loadExerciseImage(publicAssetPath(path),cached?.get(publicAssetPath(path))?.url||publicAsset(path),controller.signal)] as const)).then(results=>{
   if(!controller.signal.aborted)setState({key,status:results.every(([,src])=>src)?'ready':'failed',sources:Object.fromEntries(results.filter((entry):entry is readonly [string,string]=>Boolean(entry[1])))});
  });
  return()=>controller.abort();
 },[key,cached]);
 const current:ImageState=key==='[]'?{key,status:'ready',sources:{}}:state.key===key?state:{key,status:'loading',sources:{}};
 return {...current,fail:()=>setState(s=>s.key===key?{...s,status:'failed'}:{key,status:'failed',sources:{}})};
}
