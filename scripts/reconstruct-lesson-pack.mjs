import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';

/** Rebuild checked classroom media from compact repository parts. @param {string} root @param {string} name */
export function reconstructLessonPack(root,name){
 const folder=resolve(root,'lesson-media',name);
 const manifest=JSON.parse(readFileSync(resolve(folder,'manifest.json'),'utf8'));
 const bytes=Buffer.concat(manifest.parts.map(/** @param {string} part */part=>readFileSync(resolve(folder,part))));
 const hash=/** @param {Buffer} b */b=>createHash('sha256').update(b).digest('hex');
 if(hash(bytes)!==manifest.sha256)throw Error('Incomplete lesson pack: '+name);
 const files=JSON.parse(gunzipSync(bytes).toString('utf8'));
 for(const file of files){
  if(typeof file.path!=='string'||file.path.includes('..')||!['lessons/'+name+'/','lesson-audio/'+name+'/'].some(prefix=>file.path.startsWith(prefix)))throw Error('Invalid lesson asset path');
  const data=Buffer.from(file.data,'base64');
  if(hash(data)!==file.sha256)throw Error('Incomplete lesson asset: '+file.path);
  const target=resolve(root,'public',file.path);mkdirSync(dirname(target),{recursive:true});writeFileSync(target,data);
 }
 return files.length;
}
