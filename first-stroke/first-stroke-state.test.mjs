import { createFirstStroke } from './first-stroke-state.mjs';
function runTests(createFirstStroke){
 const s=createFirstStroke(),names=[];const d=(type,rest={})=>s.dispatch({type,stateId:s.snapshot().stateId,...rest});const c=(name,ok)=>{if(!ok)throw Error(name);names.push(name)};
 c("skip",d("skip").state==="S1");c("stale intro",!d("anim.done",{stateId:"S0-1",animationId:"intro"}).ok);c("no continue",!d("continue").ok);
 c("start",d("stroke.start",{strokeId:"a",pointerId:1}).ok);c("second pointer",!d("stroke.start",{strokeId:"b",pointerId:2}).ok);c("wrong end",!d("stroke.end",{strokeId:"a",pointerId:2}).ok);c("cancel",d("stroke.cancel",{strokeId:"a",pointerId:1}).active===null);c("no reused id",!d("stroke.start",{strokeId:"a",pointerId:1}).ok);
 c("assist",d("assist",{strokeId:"b"}).ok);c("assist pass",d("assess.result",{strokeId:"b",target:"left",verdict:"pass"}).guided[0].assisted);c("duplicate result",!d("assess.result",{strokeId:"b",target:"left",verdict:"pass"}).ok);
 function stroke(id,target,side,verdict="pass"){d("stroke.start",{strokeId:id,pointerId:1});d("stroke.end",{strokeId:id,pointerId:1});return d("assess.result",{strokeId:id,target,side,verdict});}
 c("right",stroke("c","right").state==="S3");c("continue",d("continue").state==="S4");const before=s.snapshot().stateId;c("replay",d("replay").stateId!==before);c("preserve guided",s.snapshot().guided.length===2);c("reveal",d("continue").state==="S5");c("S6",d("continue").state==="S6");c("not finished",!d("continue").ok);c("hint",d("hint.show",{target:"road1"}).hinted);c("left road",stroke("d","road1","left").roads[0].hinted);c("same side blocked",!stroke("e","road2","left").ok);c("invalid same side clears pending",s.snapshot().pending===null);c("right road",stroke("f","road2","right").roads.length===2);c("undo",d("undo").roads.length===1);c("redo",stroke("g","road2","right").roads.length===2);c("end",d("continue").state==="S7");c("next",d("continue").state==="S8");c("choice",d("next.choose",{choiceId:"rooms"}).choice==="rooms");c("duplicate choice",!d("next.choose",{choiceId:"streets"}).ok);
 const q=createFirstStroke(),f=(type,rest={})=>q.dispatch({type,stateId:q.snapshot().stateId,...rest});
 f("skip");f("stroke.start",{strokeId:"x",pointerId:1});f("stroke.end",{strokeId:"x",pointerId:1});
 c("wrong target releases pending",!f("assess.result",{strokeId:"x",target:"right",verdict:"pass"}).ok&&q.snapshot().pending===null);
 f("stroke.start",{strokeId:"y",pointerId:1});f("stroke.end",{strokeId:"y",pointerId:1});
 c("foreign result does not release",!f("assess.result",{strokeId:"x",target:"left",verdict:"pass"}).ok&&q.snapshot().pending.strokeId==="y");
 c("abandon wrong id",!f("abandon",{strokeId:"x"}).ok);
 c("abandon current",f("abandon",{strokeId:"y"}).ok&&q.snapshot().pending===null);
 for(const [id,target] of [["g1","left"],["g2","right"]]){f("assist",{strokeId:id});f("assess.result",{strokeId:id,target,verdict:"pass"});}
 f("continue");f("continue");f("continue");f("assist",{strokeId:"r1"});f("assess.result",{strokeId:"r1",target:"road1",verdict:"pass",side:"left"});
 c("S6 assisted tracked",q.snapshot().roads[0].assisted===true);
 f("hint.show",{target:"road2"});f("stroke.start",{strokeId:"r2",pointerId:2});f("stroke.end",{strokeId:"r2",pointerId:2});f("assess.result",{strokeId:"r2",target:"road2",verdict:"pass",side:"right"});
 c("hint exposure explicit",q.snapshot().roads[1].hintExposedBefore===true&&!q.snapshot().roads[1].assisted);return names;
}
console.log(runTests(createFirstStroke));
