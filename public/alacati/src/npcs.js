import {npcDefinitions} from './npc-data.js';import {characterModel} from './character-model.js';import {move,groundHeight} from './collision.js';
export function shortestAngle(a,b){return Math.atan2(Math.sin(b-a),Math.cos(b-a));}
export function createNPCs(scene,staticBoxes,surfaces){const colliders=[],targets=[],models=npcDefinitions.map(def=>{const rig=characterModel(def);scene.add(rig.root);rig.root.position.set(def.position.x,groundHeight(def.position.x,def.position.z,surfaces),def.position.z);rig.root.rotation.y=def.rotation;const body={id:def.id,tag:'npc',minX:0,maxX:0,minZ:0,maxZ:0,minY:0,maxY:2};colliders.push(body);const target={id:def.id,kind:'dialogue',npcId:def.id,action:'Konuş · '+def.name,position:{x:def.position.x,y:def.behavior==='sit'?1.24:1.55,z:def.position.z},range:3.2,minDot:.88,ignore:[def.id,...(def.benchId?[def.benchId]:[])]};targets.push(target);return {def,rig,body,target,next:1,phase:0,animationTime:0};});
 function sync(model){const {x,z,y}=model.rig.root.position;Object.assign(model.body,{minX:x-.24,maxX:x+.24,minZ:z-.24,maxZ:z+.24,minY:y,maxY:y+model.def.height});Object.assign(model.target.position,{x,z,y:y+(model.def.behavior==='sit'?1.2:1.5)});}
 models.forEach(sync);
 return {models,colliders,targets,update(dt,time,player,quality='high',talkingId=null,paused=false){for(const model of models){const {def,rig}=model,p=rig.root.position,dist=Math.hypot(p.x-player.x,p.z-player.z);let moving=0,targetYaw=def.rotation;
  if(def.behavior==='walk'&&!paused&&talkingId!==def.id&&dist>1.25){const waypoint=def.route[model.next],dx=waypoint[0]-p.x,dz=waypoint[1]-p.z,length=Math.hypot(dx,dz);if(length<.12)model.next=(model.next+1)%def.route.length;else{const old={x:p.x,z:p.z},step=Math.min(def.speed*dt,length);move(p,dx/length*step,dz/length*step,[...staticBoxes,...colliders.filter(c=>c.id!==def.id)]);const traveled=Math.hypot(p.x-old.x,p.z-old.z);moving=traveled>dt*.1?1:0;model.phase+=traveled/1.2*Math.PI*2;targetYaw=Math.atan2(dx,dz);}}
  else if(def.behavior==='walk')targetYaw=rig.root.rotation.y;
  if(((!moving&&dist<4)||talkingId===def.id)&&def.behavior!=='photo'&&def.behavior!=='sit')targetYaw=Math.atan2(player.x-p.x,player.z-p.z);
  rig.root.rotation.y+=shortestAngle(rig.root.rotation.y,targetYaw)*(1-Math.exp(-dt*3));rig.root.position.y=groundHeight(p.x,p.z,surfaces);rig.root.visible=dist<72;
  model.animationTime+=dt;if(dist<22||model.animationTime>(quality==='high'?.15:.25)){rig.animate(time,{walking:moving,talking:talkingId===def.id,seated:def.behavior==='sit',photo:def.behavior==='photo',phase:model.phase});model.animationTime=0;}
  rig.root.traverse(o=>{if(o.isMesh)o.castShadow=quality==='high'&&dist<26;});sync(model);
 }} };
}
