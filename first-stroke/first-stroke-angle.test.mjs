import { assessRoad } from './first-stroke-road.mjs';
function runAngleTests(assessRoad){
 const viewport={widthCss:369,heightCss:492},vp={x:.5,y:.42};let count=0;
 function assert(ok,msg){if(!ok)throw Error(msg);count++;}
 function points(deg,fraction,side,viewport,n=40){
 const a={x:side==="left"?.2:.8,y:.99};
 const dx=(vp.x-a.x)*viewport.widthCss,dy=(vp.y-a.y)*viewport.heightCss,t=deg*Math.PI/180;
 const rx=dx*Math.cos(t)-dy*Math.sin(t),ry=dx*Math.sin(t)+dy*Math.cos(t);
 const k=fraction*dy/ry;
 return Array.from({length:n+1},(_,i)=>({x:a.x+rx*k*i/n/viewport.widthCss,y:a.y+ry*k*i/n/viewport.heightCss,tMs:i*16}));
 }
 for(const v of [viewport,{widthCss:750,heightCss:1000},{widthCss:1000,heightCss:500}])for(const side of ["left","right"])for(const fraction of [.72,.8,1,1.08])for(const deg of [-15,-12.01,-12,-6.01,-6,-3,0,3,6,6.01,12,12.01,15]){
 const ps=points(deg,fraction,side,v);
 if(ps.some(p=>p.x<0||p.x>1||p.y<0||p.y>1))continue;
 const expected=Math.abs(deg)<=6?"pass":Math.abs(deg)<=12?"hint":"retry";
 for(const reverse of [false,true]){
 const r=assessRoad({viewport:v,vp,points:reverse?[...ps].reverse():ps});
 assert(r.angleDeg!==null&&Math.abs(r.angleDeg-Math.abs(deg))<1e-7,`angle ${JSON.stringify({v,side,fraction,deg,r})}`);
 // Angle exactness is independent of side-width rule, so pass verdict only if bottom offset valid (always here).
 assert(r.verdict===expected,`verdict ${JSON.stringify({v,side,fraction,deg,r})}`);
 }
 }
 return count;
}
console.log('Angle assertions:',runAngleTests(assessRoad));
