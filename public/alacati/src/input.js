export class Input{
 constructor(canvas,onPause,onInteract=()=>{}){
  this.keys=new Set();this.x=this.y=0;this.run=false;this.lookX=this.lookY=0;this.active=false;this.sensitivity=1;
  const joy=document.querySelector('#joystick'),knob=document.querySelector('#knob');let jid=null,cid=null,last=null;
  this.physicalKeys=new Set();this.suppressed=new Set();
  this.reset=()=>{this.suppressed=new Set(this.physicalKeys);this.keys.clear();this.x=this.y=this.lookX=this.lookY=0;this.run=false;jid=cid=null;last=null;knob.style.transform='';document.querySelector('#run')?.classList.remove('selected');};
  addEventListener('keydown',e=>{if(e.code==='Escape'){onPause('escape');return;}if(e.target?.closest?.('button,a,input,select,textarea,[contenteditable="true"]'))return;if(!e.repeat)this.suppressed.delete(e.code);this.physicalKeys.add(e.code);if(this.active&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.code==='KeyE'&&this.active&&!e.repeat&&!this.suppressed.has(e.code)){onInteract();return;}if(this.active&&!this.suppressed.has(e.code))this.keys.add(e.code);});
  addEventListener('keyup',e=>{this.keys.delete(e.code);this.physicalKeys.delete(e.code);this.suppressed.delete(e.code);});addEventListener('blur',()=>{this.physicalKeys.clear();this.reset();});
  document.addEventListener('visibilitychange',()=>{this.reset();if(document.hidden)onPause('visibility');});
  document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&this.active)onPause('lock');});
  document.addEventListener('mousemove',e=>{if(document.pointerLockElement&&this.active){this.lookX+=e.movementX;this.lookY+=e.movementY;}});
  canvas.addEventListener('click',()=>{if(this.active&&window.MirasUI?.settings.get().pointerLock&&!matchMedia('(pointer:coarse)').matches&&!document.body?.classList.contains('touch-controls'))canvas.requestPointerLock?.()?.catch?.(()=>{});});
  const update=e=>{const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy),scale=Math.min(1,48/(l||1));this.x=dx*scale/48;this.y=-dy*scale/48;knob.style.transform=`translate(${dx*scale}px,${dy*scale}px)`;};
  joy.addEventListener('pointerdown',e=>{if(!this.active||jid!==null)return;jid=e.pointerId;joy.setPointerCapture(jid);update(e);});
  joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)update(e);});
  const stop=e=>{if(e.pointerId===jid){jid=null;this.x=this.y=0;knob.style.transform='';}};
  for(const event of ['pointerup','pointercancel','lostpointercapture'])joy.addEventListener(event,stop);
  // Separate pointer ownership allows joystick and camera to operate simultaneously.
  // Mouse dragging also works if the embedded browser cannot grant pointer lock.
  canvas.addEventListener('pointerdown',e=>{if(this.active&&!document.pointerLockElement&&cid===null){cid=e.pointerId;last=[e.clientX,e.clientY];canvas.setPointerCapture(cid);}});
  canvas.addEventListener('pointermove',e=>{if(e.pointerId===cid&&last&&!document.pointerLockElement){this.lookX+=e.clientX-last[0];this.lookY+=e.clientY-last[1];last=[e.clientX,e.clientY];}});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(e.pointerId===cid){cid=null;last=null;}if(event==='pointercancel')this.reset();});
  document.querySelector('#run').onclick=e=>{if(!this.active)return;this.run=!this.run;e.currentTarget.classList.toggle('selected',this.run);};
 }
 vector(){let x=this.x+(this.keys.has('KeyD')||this.keys.has('ArrowRight')?1:0)-(this.keys.has('KeyA')||this.keys.has('ArrowLeft')?1:0),y=this.y+(this.keys.has('KeyW')||this.keys.has('ArrowUp')?1:0)-(this.keys.has('KeyS')||this.keys.has('ArrowDown')?1:0);const n=Math.max(1,Math.hypot(x,y));return {x:x/n,y:y/n,run:this.run||this.keys.has('ShiftLeft')||this.keys.has('ShiftRight')};}
}


