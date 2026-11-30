export function createControls(canvas,onLook,onInteract,onPause,isPlaying){
  const keys=new Set(), thumb=document.querySelector('#stick'), knob=thumb.querySelector('i');
  const look=document.querySelector('#look'), run=document.querySelector('#run');
  let stickId=null,lookId=null,runId=null,dx=0,dz=0,lastX=0,lastY=0,drag=null;
  const moving=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'];
  function reset(){
    keys.clear();stickId=lookId=runId=drag=null;dx=dz=0;knob.style.transform='';
  }
  function joy(e){
    const rect=thumb.getBoundingClientRect();
    let x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;
    const length=Math.max(41,Math.hypot(x,y));x/=length;y/=length;
    dx=x;dz=-y;knob.style.transform='translate('+x*36+'px,'+y*36+'px)';
  }
  document.addEventListener('keydown',e=>{
    if(!isPlaying())return;
    if(moving.includes(e.code)){e.preventDefault();keys.add(e.code);}
    if(e.repeat)return;
    if(e.code==='KeyE')onInteract();
    if(e.code==='Escape'&&!document.pointerLockElement)onPause();
    if(e.code==='KeyM')onPause('map');
  });
  document.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',()=>{reset();if(isPlaying())onPause();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){reset();if(isPlaying())onPause();}});
  document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&isPlaying())onPause();});
  document.addEventListener('mousemove',e=>{if(isPlaying()&&document.pointerLockElement===canvas)onLook(e.movementX,e.movementY,.0022);});
  canvas.addEventListener('pointerdown',e=>{
    if(!isPlaying()||e.pointerType==='touch')return;
    drag=e.pointerId;lastX=e.clientX;lastY=e.clientY;
    if(window.MirasUI?.settings.get().pointerLock){try{canvas.requestPointerLock()?.catch(()=>{});}catch{}}
    try{canvas.setPointerCapture(e.pointerId);}catch{}
  });
  canvas.addEventListener('pointermove',e=>{
    if(isPlaying()&&drag===e.pointerId&&!document.pointerLockElement){
      onLook(e.clientX-lastX,e.clientY-lastY,.003);lastX=e.clientX;lastY=e.clientY;
    }
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{drag=null;});
  thumb.addEventListener('pointerdown',e=>{
    if(!isPlaying()||stickId!==null)return;
    stickId=e.pointerId;thumb.setPointerCapture(e.pointerId);joy(e);
  });
  thumb.addEventListener('pointermove',e=>{if(stickId===e.pointerId)joy(e);});
  look.addEventListener('pointerdown',e=>{
    if(!isPlaying()||lookId!==null)return;
    lookId=e.pointerId;lastX=e.clientX;lastY=e.clientY;look.setPointerCapture(e.pointerId);
  });
  look.addEventListener('pointermove',e=>{
    if(lookId!==e.pointerId)return;
    onLook(e.clientX-lastX,e.clientY-lastY,.004);lastX=e.clientX;lastY=e.clientY;
  });
  run.addEventListener('pointerdown',e=>{
    if(!isPlaying()||runId!==null)return;
    runId=e.pointerId;run.setPointerCapture(e.pointerId);
  });
  function release(e){
    if(e.pointerId===stickId){stickId=null;dx=dz=0;knob.style.transform='';}
    if(e.pointerId===lookId)lookId=null;
    if(e.pointerId===runId)runId=null;
  }
  for(const el of [thumb,look,run])for(const name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,release);
  document.querySelector('#use').addEventListener('click',onInteract);
  return {reset,read(){
    const held=(...names)=>names.some(k=>keys.has(k));
    return {
      x:dx+Number(held('KeyD','ArrowRight'))-Number(held('KeyA','ArrowLeft')),
      z:dz+Number(held('KeyW','ArrowUp'))-Number(held('KeyS','ArrowDown')),
      run:runId!==null||held('ShiftLeft','ShiftRight'),
    };
  }};
}

