import * as THREE from "three";
let loaded=false, procTime=0, procType=null, bones={}, baseRot={};
function cleanBone(n){ return n.replace(/^mixamorig:?/i,"").replace(/[^a-zA-Z0-9]/g,"").toLowerCase(); }
export function initAnimations(loader, rootObj){
  if(!rootObj||loaded) return;
  rootObj.traverse(b=>{
    if(b.isBone||b.type==="Bone"){
      const k=cleanBone(b.name);
      if(k.includes("leftarm")||k.includes("upperarml")||k==="arml"){ bones.lArm=b; baseRot.lArm=b.rotation.clone(); }
      if(k.includes("rightarm")||k.includes("upperarmr")||k==="armr"){ bones.rArm=b; baseRot.rArm=b.rotation.clone(); }
      if(k.includes("leftupleg")||k.includes("thighl")||k==="legl"){ bones.lLeg=b; baseRot.lLeg=b.rotation.clone(); }
      if(k.includes("rightupleg")||k.includes("thighr")||k==="legr"){ bones.rLeg=b; baseRot.rLeg=b.rotation.clone(); }
    }
  });
  if(Object.keys(bones).length>0) loaded=true;
}
export function playActionOnce(type){ procType=type; procTime=0.45; }
export function updateAnimations(delta,isMoving,isRunning,rootObj){
  const t=performance.now()*0.001, f=isRunning?13:7.5, amp=isMoving?(isRunning?0.75:0.42):0.03;
  if(bones.lLeg&&bones.rLeg&&baseRot.lLeg&&baseRot.rLeg){
    bones.lLeg.rotation.x=baseRot.lLeg.x+Math.sin(t*f)*amp;
    bones.rLeg.rotation.x=baseRot.rLeg.x-Math.sin(t*f)*amp;
  }
  if(bones.lArm&&bones.rArm&&baseRot.lArm&&baseRot.rArm){
    bones.lArm.rotation.copy(baseRot.lArm);
    bones.rArm.rotation.copy(baseRot.rArm);
    if(procTime>0&&procType==="punch"){
      const p=Math.sin((1-procTime/0.45)*Math.PI);
      bones.rArm.rotation.x=baseRot.rArm.x-p*1.4;
    }else if(procTime>0&&procType==="push"){
      const p=Math.sin((1-procTime/0.45)*Math.PI);
      bones.lArm.rotation.x=baseRot.lArm.x-p*1.2;
      bones.rArm.rotation.x=baseRot.rArm.x-p*1.2;
    }else if(procTime>0&&procType==="jump"){
      const p=Math.sin((1-procTime/0.45)*Math.PI);
      bones.lArm.rotation.x=baseRot.lArm.x-p*1.1;
      bones.rArm.rotation.x=baseRot.rArm.x-p*1.1;
    }else{
      bones.lArm.rotation.x=baseRot.lArm.x-Math.sin(t*f)*amp*0.8;
      bones.rArm.rotation.x=baseRot.rArm.x+Math.sin(t*f)*amp*0.8;
    }
  }
  if(rootObj){
    if(procTime>0){
      procTime-=delta;
      const p=Math.sin((1-procTime/0.45)*Math.PI);
      if(procType==="punch") rootObj.rotation.y=p*0.45;
      else if(procType==="push") rootObj.rotation.x=p*0.2;
    }else{
      rootObj.rotation.y=THREE.MathUtils.lerp(rootObj.rotation.y,0,0.2);
      rootObj.rotation.x=THREE.MathUtils.lerp(rootObj.rotation.x,isMoving?(isRunning?0.08:0.03):0,0.15);
      if(isMoving) rootObj.position.y=Math.abs(Math.sin(t*f))*(isRunning?0.06:0.03);
    }
  }
}