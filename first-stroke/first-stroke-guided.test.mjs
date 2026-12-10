import { readFileSync } from 'node:fs';
import { assessGuided } from './first-stroke-guided.mjs';
function runFixtures(fixtures, scorer){
 const near=(a,b)=>a===null||b===null?a===b:Math.abs(a-b)<=1e-6;
 const results=fixtures.cases.map(c=>{const a=scorer(c),e=c.expected;
 const pass=a.verdict===e.verdict&&a.reason===e.reason&&near(a.coverage,e.coverage)&&(!("angleDeg" in e)||near(a.angleDeg,e.angleDeg))&&(!e.angleRange||(a.angleDeg>=e.angleRange[0]&&a.angleDeg<=e.angleRange[1]))&&(!e.coveredIntervals||(a.coveredIntervals.length===e.coveredIntervals.length&&a.coveredIntervals.every((v,i)=>v.every((n,j)=>near(n,e.coveredIntervals[i][j])))));
 return {name:c.name,pass,actual:a};});
 return results;
}
const fixtures=JSON.parse(readFileSync(new URL('../contracts/first-stroke.fixtures.json',import.meta.url),'utf8'));
const results=runFixtures(fixtures,assessGuided);console.log(JSON.stringify(results,null,2));if(results.some(x=>!x.pass))process.exitCode=1;
