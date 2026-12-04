import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
export function checkPlannerDeployment(root=process.cwd()){
 const source=fs.readFileSync(path.join(root,'classroom-backend/worker.ts'),'utf8');
 for(const route of ['/lesson-planner','/current-lessons']){
  if(!new RegExp('path\\s*===\\s*[\'\"]'+route+'[\'\"]').test(source))throw Error('Refusing an outdated classroom build: missing '+route+'. Use the current repository source.');
 }
 if(!/export const PLANNER_API_VERSION\s*=\s*1/.test(source))throw Error('Missing planner compatibility marker.');
 for(const file of ['classroom-backend/lesson-planner.ts','lib/lesson-planner.ts','lib/official-planner-curriculum.ts'])if(!fs.existsSync(path.join(root,file)))throw Error('Missing planner dependency: '+file);
 return true;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){checkPlannerDeployment(process.argv[2]);console.log('Planner deployment checks passed.');}
