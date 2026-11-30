import './miras-bridge.js';
import * as T from 'three';
import {createScene} from './scene.js';
import {spawn,level,stepPlayer,rooms} from './layout.js';
import {exhibits,guides,quests,complete} from './content.js';
import {createControls} from './controls.js';
import {createUI,drawMap,readSave,fresh,persist,restore} from './ui.js';
import {createAudio} from './audio.js';

const viewport=document.querySelector('#viewport');
let renderer;
try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}
catch{
  viewport.innerHTML='<p style="padding:2rem">Müzeyi açmak için WebGL 2 destekli bir tarayıcı ve donanım hızlandırması gerekiyor.</p>';
}
if(renderer)launch();
function launch(){
  renderer.setSize(innerWidth,innerHeight);
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.18;
  viewport.append(renderer.domElement);
  const {scene,solids,markers,sun}=createScene();
  const camera=new T.PerspectiveCamera(65,innerWidth/innerHeight,.06,100);
  camera.rotation.order='YXZ';
  const hud=document.querySelector('#hud'),loc=document.querySelector('#location');
  const touch=document.querySelector('#touch'),prompt=document.querySelector('#prompt');
  const reticle=document.querySelector('#reticle');
  const touchDevice=matchMedia('(pointer:coarse)');
  const audio=createAudio(), points=[...exhibits,...guides];
  let saved=readSave(), data=saved||fresh(), p={...spawn}, mode='home', returnTo='home', current=null;
  let started=false, mapFloor=0, elapsed=0, stride=0, previous=performance.now(), lastInterior=false;
  let cameraHeight=1.65;
  const floor=()=>p.y>=level/2?1:0;
  const inside=()=>Math.abs(p.x)<7 && Math.abs(p.z)<5.52;
  const save=()=>{
    if(started)data.position={...p};
    if(started||saved){persist(data);saved=data;}
  };
  const settings=(name,value)=>{
    data[name]=value;
    if(name==='quality')quality();
    if(name==='volume')audio.volume(value);
    save();
  };
  function quality(){
    const high=data.quality==='high', low=data.quality==='low';
    renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.8:low?1:1.3));
    renderer.setSize(innerWidth,innerHeight);
    renderer.shadowMap.enabled=!low;
    sun.shadow.mapSize.set(high?2048:1024,high?2048:1024);
    sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true;
  }
  function look(x,y,sensitivity){
    sensitivity*=window.MirasUI?.settings.get().sensitivity??1;
    p.yaw=(p.yaw-x*sensitivity)%(Math.PI*2);
    p.pitch=T.MathUtils.clamp(p.pitch-y*sensitivity,-1.48,1.48);
  }
  const controls=createControls(renderer.domElement,look,interact,(panel='pause')=>show(panel),()=>mode==='play');
  const ui=createUI({handle,settings,map:canvas=>{
    const q=quests.find(q=>q.id===data.active);
    const next=q && [...q.ids.filter(id=>!data.seen.includes(id)),...(q.any&&!q.any.some(id=>data.seen.includes(id))?[q.any[0]]:[])][0];
    drawMap(canvas,mapFloor,p,guides,exhibits.find(e=>e.id===next&&e.floor===mapFloor));
  }});
  function show(panel,entry){
    if(panel==='map'&&mode!=='map')mapFloor=floor();
    if(panel==='settings'||panel==='controls')returnTo=mode==='home'?'home':'pause';
    mode=panel;
    controls.reset();
    if(document.pointerLockElement)document.exitPointerLock();
    touch.hidden=true;hud.hidden=true;prompt.hidden=true;reticle.hidden=true;
    save();
    if(window.__muShow?.(panel))return;
    ui.show(panel,data,entry,Boolean(saved));
  }
  function resume(){
    mode='play';started=true;controls.reset();ui.close();
    hud.hidden=false;touch.hidden=!touchDevice.matches;reticle.hidden=touchDevice.matches;
    audio.start(data.volume);
    save();
  }
  function info(id){
    const entry=exhibits.find(e=>e.id===id);
    if(!entry)return;
    if(!data.seen.includes(id))data.seen.push(id);
    show('information',entry);
  }
  function interact(){
    if(mode!=='play'||!current)return;
    if(current.links)show('guide',current);
    else info(current.id);
  }
  function handle(id){
    if(id==='new'&&saved){show('confirm');return;}
    if(id==='new'||id==='reset'||id==='continue'){
      const currentSettings={quality:data.quality,volume:data.volume};
      data=id==='continue'&&saved?saved:{...fresh(),...currentSettings};
      p=restore(data.position,solids);cameraHeight=p.y+1.65;
      quality();resume();return;
    }
    if(id==='resume'){resume();return;}
    if(id==='escape'){
      if(mode==='home')return;
      if(mode==='confirm'){show('home');return;}
      if(mode==='settings'||mode==='controls'){show(returnTo);return;}
      resume();return;
    }
    if(id==='back'){show(returnTo);return;}
    if(id==='mute'){settings('volume',data.volume?0:.32);ui.show('settings',data);return;}
    if(id.startsWith('info-')){info(id.slice(5));return;}
    if(id.startsWith('quest-')){
      const quest=quests.find(q=>q.id===id.slice(6));
      if(!data.started.includes(quest.id))data.started.push(quest.id);
      data.active=quest.id;show(complete(quest,data.seen)?'quests':'map');return;
    }
    if(id==='map0'||id==='map1'){mapFloor=Number(id.at(-1));show('map');return;}
    show(id);
  }
  hud.addEventListener('click',e=>{
    const button=e.target.closest('[data-panel]');
    if(button)show(button.dataset.panel);
  });
  prompt.addEventListener('click',interact);
  touchDevice.addEventListener('change',()=>{
    controls.reset();touch.hidden=mode!=='play'||!touchDevice.matches;
    reticle.hidden=mode!=='play'||touchDevice.matches;
  });
  window.addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight);
  });
  window.addEventListener('pagehide',save);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(mode==='play')show('pause');});
  renderer.domElement.addEventListener('webglcontextrestored',quality);
  function nearby(){
    let nearest=null,best=2.02;
    for(const e of points){
      if(Math.abs(p.y-e.floor*level)>.48)continue;
      if(e.id!=='wood'&&e.id!=='museum'){
        if(!inside())continue;
        if(e.x>2&&p.x<2||e.x< -2&&p.x> -2)continue;
      }
      const d=Math.hypot(p.x-e.x,p.z-e.z);
      if(d<best){nearest=e;best=d;}
    }
    return nearest;
  }
  function frame(now){
    const dt=Math.min(.05,(now-previous)/1000);previous=now;
    if(mode==='play'){
      const m=controls.read(), normal=Math.max(1,Math.hypot(m.x,m.z));
      const speed=(m.run?5.6:2.8)*dt/normal;
      const dx=(m.x*Math.cos(p.yaw)-m.z*Math.sin(p.yaw))*speed;
      const dz=(-m.x*Math.sin(p.yaw)-m.z*Math.cos(p.yaw))*speed;
      const oldX=p.x,oldZ=p.z;
      stepPlayer(p,dx,dz,solids);
      stride+=Math.hypot(p.x-oldX,p.z-oldZ);
      if(stride>.86){audio.step(inside());stride=0;}
      if(lastInterior!==inside()){lastInterior=inside();audio.room(lastInterior);}
      current=nearby();
      prompt.hidden=!current;
      if(current)prompt.textContent=(touchDevice.matches?'':'E · ')+current.title+(current.links?' ile konuş':'');
      const room=rooms.find(r=>r.floor===floor()&&Math.abs(p.x-r.x)<r.w/2&&Math.abs(p.z-r.z)<r.d/2);
      const label=inside()?(floor()?'Üst kat':'Giriş katı')+(room?' · '+room.name:' · Merdiven'):'Hisarkapı Uluyolu · Dış alan';
      if(loc.textContent!==label)loc.textContent=label;
      elapsed+=dt;
      if(elapsed>1.5){elapsed=0;save();}
    }
    cameraHeight+=(p.y+1.65-cameraHeight)*(1-Math.exp(-18*dt));
    camera.position.set(p.x,cameraHeight,p.z);camera.rotation.set(p.pitch,p.yaw,0);
    for(const mark of markers.values())mark.quaternion.copy(camera.quaternion);
    renderer.render(scene,camera);
    requestAnimationFrame(frame);
  }
  window.__miras={handle,ui,interact,settings,get mode(){return mode},get saved(){return Boolean(saved)}};
  quality();show('home');requestAnimationFrame(frame);
}


