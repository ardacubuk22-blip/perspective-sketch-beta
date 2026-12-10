import { resolveFirstStrokeNext } from './first-stroke-next.mjs';
function runRouteTests(resolveFirstStrokeNext){
 const L=[{id:"road"},{id:"box2"},{id:"room"}],B=[{id:"street"}],out=[];const f=(choice,mode="adult",lessons=L,library=B)=>resolveFirstStrokeNext({choice,mode,lessons,library});const c=(name,ok)=>{if(!ok)throw Error(name);out.push(name)};
 c("room",f("rooms").index===2&&!f("rooms").lib);c("street",f("streets").index===0&&f("streets").lib);c("vehicle foundation",f("vehicles").id==="box2"&&!!f("vehicles").note);c("child unchanged",f("rooms","kid").status==="ignore");c("fresh defers",f("streets",null).status==="defer");c("unknown",f("unknown").status==="ignore");c("prototype key",f("__proto__").status==="ignore");c("missing",f("rooms","adult",[]).status==="fallback");c("locked",f("streets","adult",L,[{id:"street",pro:true}]).status==="fallback");c("reordered",f("rooms","adult",L.slice().reverse()).index===0);c("bad collection",f("rooms","adult",null).status==="fallback");return out;
}
console.log(runRouteTests(resolveFirstStrokeNext));
