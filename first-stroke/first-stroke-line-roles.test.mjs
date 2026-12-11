import { LINE_ROLES,screenStroke,documentStroke,nominalScreenWidth } from './first-stroke-line-roles.mjs';
let n=0;const check=(ok,msg)=>{if(!ok)throw new Error(msg);n++};const eq=(a,b)=>Math.abs(a-b)<1e-10;
for(const [role,w] of Object.entries(LINE_ROLES)){
 const a=screenStroke(role);
 check(a['vector-effect']==='non-scaling-stroke'&&a['data-line-role']===role,role+' attributes');
 for(const width of [240,280,320,360,393,660,750]){
  check(eq(nominalScreenWidth(w,width/750,true),w),role+' fixed screen');
  check(eq(documentStroke(role)*width/750,w*width/320),role+' document scaling');
 }
 check(eq(documentStroke(role)*320/750,w),role+' reference match');
}
check(LINE_ROLES.grid<LINE_ROLES.construction&&LINE_ROLES.construction<LINE_ROLES.contour&&LINE_ROLES.contour<LINE_ROLES.learnerPencil,'hierarchy');
for(const fn of [()=>screenStroke('__proto__'),()=>documentStroke('detail',0),()=>documentStroke('detail',750,NaN),()=>nominalScreenWidth(-1,1),()=>nominalScreenWidth(1,0)]){let threw=false;try{fn()}catch(e){threw=e instanceof RangeError}check(threw,'reject invalid')}
console.log(n+' line role assertions passed');
