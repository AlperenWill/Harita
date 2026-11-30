import './miras-bridge.js';
import { createRenderer } from './renderer.js';
import { createWorld, spawn } from './world.js';
import { createPlayer } from './player.js';
import { crowd } from './people.js';
import { atmosphere } from './sound.js';
import { clearExploration, completed, loadProgress, quests, recordPhoto, saveProgress } from './progress.js';
import { entries, gameMap, links, stepName } from './notebook.js';

const get = id => document.getElementById(id);
const canvas=get('view'), intro=get('intro'), hud=get('hud'), panel=get('panel'), body=get('panel-body');
const start=get('start'), resume=get('continue'), pad=get('move'), thumb=pad.firstElementChild;
const action=get('interact'), sprint=get('sprint');
const coarse=matchMedia('(pointer: coarse)');
const movement=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','ShiftLeft','ShiftRight']);
const isDebug=new URLSearchParams(location.search).get('debug')==='1';
const make=(tag,text)=>{
  const element=document.createElement(tag);
  if(text!==undefined) element.textContent=text;
  return element;
};
const paragraph=text=>body.append(make('p',text));
function button(title, run) {
  const element=make('button',title);
  element.className='secondary';
  element.type='button';
  element.addEventListener('click',run);
  return element;
}

function boot() {
  const startTime=performance.now(), world=createWorld();
  const store={getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)};
  const save=loadProgress(store,world);
  const playerControl=createPlayer(spawn,world);
  const {player}=playerControl;
  const people=crowd(world.npcs,world);
  const audio=atmosphere();
  let render=createRenderer(canvas,world);
  const setupTime=performance.now()-startTime;
  let state='intro', inGame=false, panelReturn='intro', talking=null, seated=null, priorCamera=null;
  let stickId=null, lookId=null, lookTarget=null, previousX=0, previousY=0, locked=false;
  let lastFrame=0, lastSave=0, lastStats=0, statsFrameCount=0, notification=0;
  let actors=new Float32Array(), activePoint, storageWarning=false;

  function notify(text) {
    const status=get('notification');
    status.textContent=text; status.hidden=false;
    clearTimeout(notification);
    notification=setTimeout(()=>{status.hidden=true;},3200);
  }

  function persist(position=false) {
    const safe=seated??player;
    if(position && inGame && world.canStand(safe.x,safe.z)){
      save.position={x:safe.x,z:safe.z,yaw:seated?.yaw??priorCamera?.yaw??player.yaw,pitch:seated?.pitch??priorCamera?.pitch??player.pitch};
    }
    const saved=saveProgress(store,save);
    if(!saved && !storageWarning){
      storageWarning=true;
      notify('Tarayıcı kaydı kullanılamıyor. Bu oturumda keşfe devam edebilirsiniz.');
    }
    return saved;
  }

  function putAt(position) {
    Object.assign(player,position,{y:world.ground(position.x,position.z),eye:1.68});
    seated=null;
  }
  putAt(save.position??spawn);
  resume.hidden=!save.position;
  start.textContent=save.position?'Yeni keşif':'Keşfe başla';

  function reset() {
    playerControl.clear();
    const move=stickId, turn=lookId;
    stickId=null; lookId=null;
    if(move!==null&&pad.hasPointerCapture(move)) pad.releasePointerCapture(move);
    if(turn!==null&&lookTarget?.hasPointerCapture(turn)) lookTarget.releasePointerCapture(turn);
    lookTarget=null;
    sprint.setAttribute('aria-pressed','false');
    thumb.style.transform='';
  }

  function releasePointer() {
    // The exit event should not reopen the pause screen when a panel requested the release.
    locked=false;
    if(document.pointerLockElement===canvas) document.exitPointerLock();
  }

  function lockPointer() {
    if(coarse.matches||!window.MirasUI?.settings.get().pointerLock) return;
    try { canvas.requestPointerLock?.()?.catch(()=>{}); }
    catch { /* Dragging remains available when pointer lock is disabled. */ }
  }

  function enter() {
    reset(); state='play'; inGame=true; talking=null;
    intro.hidden=true; hud.hidden=false; get('photo').hidden=true;
    audio.start();
    lockPointer();
    persist(true);
  }

  function pause() {
    if(state!=='play') return;
    reset();releasePointer();persist(true);
    state='intro'; intro.hidden=false; hud.hidden=true;
    resume.hidden=false; start.textContent='Yeni keşif';
    resume.focus();
  }

  function open(title,fill) {
    panelReturn=state==='play'?'play':'intro';
    reset();releasePointer();
    state='panel'; hud.hidden=true;
    get('panel-title').textContent=title;
    body.replaceChildren();
    fill();
    panel.showModal();
  }

  function leavePanel(event) {
    if(!panel.open) return;
    event?.preventDefault();
    panel.close();
  }
  get('panel-close').addEventListener('click',leavePanel);
  panel.addEventListener('cancel',leavePanel);
  panel.addEventListener('close',()=>{
    talking=null;
    if(panelReturn==='play'){
      reset();state='play';hud.hidden=false;intro.hidden=true;
    }else if(state==='panel'){
      state='intro';intro.hidden=false;hud.hidden=true;
      (resume.hidden?start:resume).focus();
    }
  });

  start.addEventListener('click',()=>{
    if(!save.position && save.marks.size===0){putAt(spawn);enter();return;}
    open('Yeni keşif',()=>{
      paragraph('Keşifler, görevler ve fotoğraf defteri sıfırlanacak. Ayarlar korunacak.');
      body.append(button('İlerlemeyi sil ve başla',()=>{
        clearExploration(save);persist();putAt(spawn);
        panelReturn='intro';panel.close();enter();
      }));
    });
  });
  resume.addEventListener('click',enter);
  get('pause').addEventListener('click',pause);
  get('settings').addEventListener('click',()=>open('Ayarlar',makeSettings));
  get('controls').addEventListener('click',()=>open('Kontroller',()=>{
    paragraph('Bilgisayar · WASD veya ok tuşlarıyla yürü, Shift ile koş, E ile etkileş. Fareyle bakmak için sahneye tıkla. Fare kilidi yoksa basılı tutup sürükle.');
    paragraph('Telefon ve tablet · Sol joystick ile yürü. Sağı sürükleyerek bak, Koş düğmesiyle hızı değiştir, Etkileşim düğmesiyle yakındaki noktayı aç.');
    paragraph('M · Harita. J · Defter. P · Fotoğraf. Esc · Duraklat veya paneli kapat.');
  }));

  function makeSettings() {
    const settings=save.settings;
    const add=(label,key,element,read)=>{
      const field=make('label');
      field.append(make('span',label),element);
      field.className='field';
      element.addEventListener('input',()=>{settings[key]=read();persist();});
      body.append(field);
    };
    for(const [label,key,min,max] of [['Bakış hassasiyeti','sensitivity',50,200],['Ana ses','volume',0,100],['Ortam sesi','ambient',0,100]]){
      const element=make('input');
      Object.assign(element,{type:'range',min,max,value:settings[key]});
      add(label,key,element,()=>Number(element.value));
    }
    for(const [label,key,options] of [
      ['Işık','light',[['golden','Altın saat'],['day','Açık gündüz'],['dusk','Akşam']]],
      ['Görüntü kalitesi','quality',[['low','Düşük'],['medium','Orta'],['high','Yüksek']]],
    ]){
      const element=make('select');
      for(const [value,label] of options){const option=make('option',label);option.value=value;element.append(option);}
      element.value=settings[key];add(label,key,element,()=>element.value);
    }
    for(const [label,key] of [['Tam sessiz','muted'],['Hareketi azalt','reduceMotion']]){
      const element=make('input');
      Object.assign(element,{type:'checkbox',checked:settings[key]});
      add(label,key,element,()=>element.checked);
    }
  }

  function mark(id) {
    const old=quests.filter(q=>completed(q,save)).length;
    save.marks.add(id);
    const done=quests.filter(q=>completed(q,save));
    if(done.length>old) notify(`Tamamlandı · ${done.at(-1).title}`);
    persist(true);
  }

  function nearby(items, range) {
    let winner, best=range;
    for(const p of items){
      const distance=Math.hypot(player.x-p.x,player.z-p.z);
      const ground=world.ground(p.x,p.z);
      if(distance<best && Math.abs(player.y-ground)<.58
        && world.visible(player,p,ground+1.55)){best=distance;winner=p;}
    }
    return winner;
  }

  function getPoint() {
    const point=nearby(world.points,2.72), npc=nearby(world.npcs,1.87);
    if(!npc) return point;
    if(!point) return npc;
    return Math.hypot(npc.x-player.x,npc.z-player.z)+.4<Math.hypot(point.x-player.x,point.z-player.z)?npc:point;
  }

  function interact() {
    if(state!=='play') return;
    if(seated){
      Object.assign(player,seated);
      seated=null;reset();
      return;
    }
    const point=getPoint();
    if(!point) return;
    talking=point.role?point.id:null;
    mark(point.id);
    open(point.title,()=>{
      paragraph(point.text);
      const actions=make('div');
      actions.className='action-row';
      if(point.seat||point.shop){
        if(point.seat) actions.append(button('Otur',()=>{
          if(state!=='panel' || !world.canStand(player.x,player.z)) return;
          if(point.id==='kahve') mark('kahve-otur');
          seated={x:player.x,y:player.y,z:player.z,yaw:player.yaw,pitch:player.pitch};
          Object.assign(player,point.seat,{y:world.ground(point.seat.x,point.seat.z),pitch:0});
          leavePanel();
        }));
        if(['kahve','lokanta','dondurma'].includes(point.shop?.id)) actions.append(button('Sipariş ver',()=>{
          if(point.id==='kahve') mark('kahve-siparis');
          notify('Sipariş alındı. Afiyet olsun!');
        }));
      }
      if(point.photo) actions.append(button('Fotoğraf modu',()=>{
        panelReturn='intro'; leavePanel(); showPhoto();
      }));
      if(actions.childElementCount) body.append(actions);
      if(point.role==='guide'){
        body.append(button('İlgili görevi izle',()=>{
          save.active=point.id==='rehber-ada'?'kaledeniz':'han';persist();leavePanel();
        }));
      }
    });
  }
  action.addEventListener('click',interact);
  sprint.addEventListener('click',()=>{
    if(state!=='play'||seated) return;
    playerControl.running=!playerControl.running;
    sprint.setAttribute('aria-pressed',String(playerControl.running));
  });

  function showMap() {
    if(state!=='play') return;
    open('Keşif haritası',()=>{
      const map=gameMap(player,world.points,save);
      map.className='game-map';
      body.append(map);
      paragraph('Beyaz işaret · Oyuncu ve bakış yönü. Turuncu · İşletme. Yeşil · Keşif. Sarı · Etkin hedef.');
    });
  }
  get('map').addEventListener('click',showMap);

  function showJournal() {
    if(state!=='play') return;
    open('Keşif defteri',()=>{
      const tabs=make('div'), content=make('section');
      tabs.className='action-row journal-tabs';
      const buttons=[];
      const display=(index,fill)=>{
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
        content.replaceChildren();fill(content);
      };
      const pages=[
        ['Görevler',element=>{
          for(const quest of quests){
            const article=make('article');
            const done=completed(quest,save);
            article.append(make('h3',quest.title),make('p',quest.reward));
            const steps=make('ul');
            for(const id of quest.steps) steps.append(make('li',`${save.marks.has(id)?'✓':'○'} ${stepName(id,world.points)}`));
            article.append(steps);
            if(!done) article.append(button(save.active===quest.id?'Takibi bırak':'Görevi izle',()=>{
              save.active=save.active===quest.id?null:quest.id;persist();display(0,pages[0][1]);
            }));
            else article.append(make('strong','Tamamlandı'));
            element.append(article);
          }
        }],
        ['Yerler',element=>{for(const [title,text] of entries) element.append(make('h3',title),make('p',text));}],
        ['Fotoğraflar',element=>{
          element.append(make('p',`${save.photos.length} fotoğraf kaydı. İndirilen görseller tarayıcının indirmeler klasöründedir.`));
          const dates=make('ul');
          for(const {title,date} of save.photos.slice().reverse()){
            const when=new Date(date);
            dates.append(make('li',`${title} · ${Number.isNaN(when.valueOf())?'Tarih yok':when.toLocaleString('tr-TR')}`));
          }
          element.append(dates);
        }],
        ['Kaynaklar',element=>{
          const list=make('ul');
          for(const [label,url] of links){
            const link=make('a',label);link.href=url;link.target='_blank';link.rel='noreferrer';
            const li=make('li');li.append(link);list.append(li);
          }
          element.append(list);
        }],
      ];
      pages.forEach(([title,fill],i)=>{
        const tab=button(title,()=>display(i,fill));buttons.push(tab);tabs.append(tab);
      });
      body.append(tabs,content);display(0,pages[0][1]);
    });
  }
  get('journal').addEventListener('click',showJournal);

  function showPhoto(){
    if(state!=='play'&&state!=='panel') return;
    priorCamera={yaw:player.yaw,pitch:player.pitch};
    reset();releasePointer();
    state='photo';intro.hidden=true;hud.hidden=true;
    get('photo').hidden=false;get('zoom').value=100;
    get('photo-download').hidden=true;
    get('photo-preview').hidden=true;
    get('photo-target').textContent='';
    get('exit-photo').focus();
  }
  function closePhoto(){
    if(state!=='photo') return;
    Object.assign(player,priorCamera);
    delete player.photoZoom;
    priorCamera=null;
    state='play';get('photo').hidden=true;hud.hidden=false;reset();
  }
  get('camera').addEventListener('click',showPhoto);
  get('exit-photo').addEventListener('click',closePhoto);
  get('zoom').addEventListener('input',event=>{player.photoZoom=Number(event.target.value)/100;});
  get('take').addEventListener('click',()=>{
    if(state!=='photo'||!render) return;
    let image;
    try{
      ({image}=render(player,performance.now()/1000,save.settings,actors,true));
      if(!image?.startsWith('data:image/png;base64,')) throw new Error('PNG oluşturulamadı.');
    }catch{
      notify('Fotoğraf oluşturulamadı. Tekrar deneyin.');
      return;
    }
    const link=get('photo-download'), preview=get('photo-preview');
    link.href=image;link.download=`kusadasi-${Date.now()}.png`;link.hidden=false;
    preview.src=image;preview.hidden=false;
    const spot=nearby(world.points.filter(p=>p.photo),6);
    const progress=recordPhoto(save,spot,world.area(player.x,player.z));
    if(progress) mark(progress);
    else persist(true);
    get('photo-target').textContent=spot?`Deftere eklendi · ${spot.title}`:'Fotoğraf deftere eklendi.';
  });

  document.addEventListener('pointerlockchange',()=>{
    const current=document.pointerLockElement===canvas;
    if(locked&&!current) pause();
    locked=current;
  });
  addEventListener('blur',()=>{
    if(state==='photo') closePhoto();
    pause();reset();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){if(state==='photo') closePhoto();pause();reset();}
  });
  addEventListener('pagehide',()=>persist(true));
  addEventListener('keydown',event=>{
    if(event.code==='Escape'){
      if(state==='photo') closePhoto();
      else if(state==='play') pause();
      return;
    }
    if(state!=='play') return;
    const actions={KeyE:interact, KeyM:showMap, KeyJ:showJournal,KeyP:showPhoto};
    if(actions[event.code]&&!event.repeat){event.preventDefault();actions[event.code]();return;}
    if(movement.has(event.code)){
      event.preventDefault();
      if(!event.repeat) playerControl.keys.add(event.code);
    }
  });
  addEventListener('keyup',event=>playerControl.keys.delete(event.code));

  function turn(dx,dy,ratio) {
    playerControl.turn(dx,dy,ratio*save.settings.sensitivity/100);
    if(state==='photo'){
      const offset=Math.atan2(Math.sin(player.yaw-priorCamera.yaw),Math.cos(player.yaw-priorCamera.yaw));
      player.yaw=priorCamera.yaw+Math.max(-.7,Math.min(.7,offset));
      player.pitch=Math.max(priorCamera.pitch-.58,Math.min(priorCamera.pitch+.58,player.pitch));
    }
  }
  document.addEventListener('mousemove',event=>{
    if(state==='play'&&locked) turn(event.movementX,event.movementY,.0024);
  });
  function joystick(event) {
    const rect=pad.getBoundingClientRect(), x=event.clientX-rect.left-rect.width/2, y=event.clientY-rect.top-rect.height/2;
    const divisor=Math.max(34,Math.hypot(x,y));
    playerControl.stick.x=x/divisor;playerControl.stick.y=y/divisor;
    thumb.style.transform=`translate(${x/divisor*31}px,${y/divisor*31}px)`;
  }
  pad.addEventListener('pointerdown',event=>{
    if(state!=='play'||stickId!==null) return;
    event.preventDefault();
    stickId=event.pointerId;pad.setPointerCapture(stickId);joystick(event);
  });
  pad.addEventListener('pointermove',event=>{if(event.pointerId===stickId) joystick(event);});
  for(const name of ['pointerup','pointercancel','lostpointercapture']){
    pad.addEventListener(name,event=>{
      if(event.pointerId!==stickId) return;
      if(name==='pointercancel') reset();
      else{
        stickId=null; playerControl.stick.x=0;playerControl.stick.y=0;
        thumb.style.transform='';
      }
    });
  }
  for(const target of [canvas,get('look')]){
    target.addEventListener('pointerdown',event=>{
      if((state!=='play'&&state!=='photo')||lookId!==null||locked||event.button!==0) return;
      if(state==='play'&&event.pointerType==='mouse') lockPointer();
      lookId=event.pointerId;lookTarget=target;previousX=event.clientX;previousY=event.clientY;
      target.setPointerCapture(lookId);
    });
    target.addEventListener('pointermove',event=>{
      if(event.pointerId!==lookId||locked) return;
      turn(event.clientX-previousX,event.clientY-previousY,.004);
      previousX=event.clientX;previousY=event.clientY;
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture']){
      target.addEventListener(name,event=>{
        if(event.pointerId!==lookId) return;
        if(name==='pointercancel') reset();
        else{lookId=null;lookTarget=null;}
      });
    }
  }

  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    if(state==='photo') closePhoto();
    if(panel.open){panelReturn='intro';panel.close();intro.hidden=false;}
    pause();reset();render=null;
    start.disabled=resume.disabled=true;
    error('Grafik bağlantısı kesildi. Yeniden bağlanması bekleniyor.');
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    try{
      render=createRenderer(canvas,world);
      start.disabled=resume.disabled=false;get('error').hidden=true;
    }catch(issue){console.error(issue);error('Grafik bağlantısı kurulamadı. Sayfayı yeniden açın.');}
  });

  function frame(time) {
    const dt=lastFrame?Math.min(.1,(time-lastFrame)/1000):0;
    lastFrame=time;
    const beforeX=player.x,beforeZ=player.z;
    if(state==='play'&&!seated) playerControl.step(dt);
    const eye=seated?1.16:1.68;
    player.eye=save.settings.reduceMotion?eye:player.eye+(eye-player.eye)*Math.min(1,dt*8);
    const area=world.area(player.x,player.z);
    const areaElement=get('area');
    if(areaElement.textContent!==area) areaElement.textContent=area;
    const point=state==='play'&&getPoint();
    const promptTarget=seated?'Kalk':point?.title;
    if(promptTarget!==activePoint){
      activePoint=promptTarget;
      const prompt=get('prompt');
      prompt.hidden=!promptTarget;
      if(promptTarget) prompt.textContent=promptTarget;
    }
    const objective=get('objective'), quest=quests.find(q=>q.id===save.active&&!completed(q,save));
    objective.hidden=!quest;
    if(quest){
      const title=stepName(quest.steps.find(id=>!save.marks.has(id)),world.points);
      const text=`${quest.title} · ${title}`;
      if(objective.textContent!==text) objective.textContent=text;
    }
    actors=people(dt,player,time/1000,talking,save.settings.reduceMotion);
    if(dt) audio.tick(save.settings,area,time/1000,Math.hypot(player.x-beforeX,player.z-beforeZ)/dt,state==='play'||state==='photo');
    const result=render?.(player,time/1000,save.settings,actors);
    if(time-lastSave>5000&&state==='play'){lastSave=time;persist(true);}
    if(isDebug){
      statsFrameCount++;
      if(time-lastStats>1000 && result){
        const fps=1000*statsFrameCount/(time-lastStats);
        const element=get('debug');
        element.hidden=false;
        element.textContent=`${Math.round(fps)} kare/sn | ${result.calls} çizim | ${Math.round(result.vertices/3)} üçgen | kurulum ${Math.round(setupTime)} ms\n${player.x.toFixed(2)}, ${player.y.toFixed(2)}, ${player.z.toFixed(2)} | ${canvas.width}×${canvas.height}`;
        statsFrameCount=0;lastStats=time;
      }
    }
    requestAnimationFrame(frame);
  }
  window.__miras={save,persist,get inGame(){return inGame},get state(){return state}};
  requestAnimationFrame(frame);
  start.disabled=false;
}
function error(message){get('error').textContent=message;get('error').hidden=false;}
try{boot();}
catch(issue){
  console.error(issue);
  start.disabled=true;
  error('3B sahne açılamadı. WebGL destekli bir tarayıcı deneyin.');
}
