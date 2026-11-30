(() => {
const $=id=>document.getElementById(id), s=SITE, keys=new Set(), T=window.THREE;
document.title=s.name+' · Saha Defteri'; $('city').textContent=s.city+' / Saha Defteri';
let renderer,scene,camera,stage,step=0,mode='intro',yaw=0,pitch=0,last=0,stickX=0,stickY=0,drag=null,ctx,muted=true,clock=0,lastStep=0;
const photos=[];let pendingPhoto=null;const here={x:0,z:10}, key='saha-v1-'+s.city;
try{const saved=JSON.parse(localStorage.getItem(key));if(Number.isInteger(saved)&&saved>=0&&saved<=4)step=saved}catch{}
try{if(s.city==='Kırıkkale')photos.push(...JSON.parse(localStorage.getItem(key+'-album')||'[]'))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(step))}catch{}}
function tag(el,t){const n=document.createElement(el);n.textContent=t;return n}
function action(t,fn){const b=tag('button',t);b.onclick=fn;$('actions').append(b);return b}
function panel(m,k,t,p){mode=m;shutter=false;photoReady=false;$('reticle').hidden=true;keys.clear();stickX=stickY=0;$('stick').firstElementChild.style.transform='';drag=null;document.exitPointerLock?.();$('overlay').hidden=false;$('hud').hidden=$('stick').hidden=$('use').hidden=true;$('label').textContent=k;$('title').textContent=t;$('body').replaceChildren(tag('p',p));$('actions').replaceChildren()}
function tone(f,d=.12,g=.035){if(!ctx||muted)return;const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=f;a.gain.setValueAtTime(g*(window.__vol??1),ctx.currentTime);a.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);o.connect(a);a.connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)}
function intro(){panel('intro',s.city+' · saha keşfi',s.name,s.story);$('body').append(tag('small','Eğitsel canlandırma'));$('body').append(tag('p','WASD ile yürü. Fareyi basılı tutup sürükleyerek etrafına bak. E ile etkileş, Esc ile menüyü aç. Telefonda sol çubuğu ve sağdaki manzarayı sürükle.'));action(step===4?'Defteri aç':step?'Keşfe devam et':'Keşfe başla',step===4&&!roaming?finish:play);action('← Haritaya dön',()=>{location.href='../harita'})}   // Miras. Haritası: haritaya dönüş
function play(){if(step===4&&!roaming)return finish();mode='walk';$('overlay').hidden=true;$('hud').hidden=$('stick').hidden=false;lockMouse();update()}
function goal(){return s.stops[Math.min(step,2)]}
function update(){if(mode!=='walk')return;if(roaming){stage.marker.visible=false;$('count').textContent=s.city;$('goal').textContent='Serbest gezi';$('bearing').textContent='Defter · J     Menü · Esc';$('use').hidden=true;return}if(shutter){photoGuide();return}const g=goal(),dx=g.x-here.x,dz=g.z-here.z,dist=Math.hypot(dx,dz),a=Math.atan2(dx,-dz)+yaw;const dir=Math.abs(Math.sin(a))<.35?(Math.cos(a)>0?'İleri':'Arkanda'):(Math.sin(a)>0?'Sağında':'Solunda');$('count').textContent='Saha kaydı '+Math.min(step+1,3)+' / 3';$('goal').textContent=step===3?'Keşfi tamamla':g.name+' · '+verb;$('bearing').textContent=step===3?'Üç gözlem defterinde.':dir+' · '+Math.round(dist)+' m';$('use').hidden=step<3&&dist>3.7;$('use').textContent=step===3?'Keşfi tamamla · E':verb+' · E';stage.marker.visible=step<3;stage.marker.position.set(g.x,2.7+Math.sin(clock*2)*.12,g.z)}
function journal(){panel('journal','Saha defteri',s.city,step?'Kaydettiğin gözlemler':'İlk gözlemini tamamladığında burada görünecek.');for(const n of s.stops.slice(0,step))$('body').append(tag('p',n.name+' — '+n.fact));for(const src of photos.slice(0,step)){if(typeof src==='string'&&src.startsWith('data:image/jpeg;')){const img=new Image();img.alt='Kanyon fotoğraf defterinden saha karesi';img.src=src;$('body').append(img)}}if(s.map){let m=document.createElementNS('http://www.w3.org/2000/svg','svg');m.setAttribute('viewBox','0 0 200 80');m.innerHTML='<path d="M20 65 Q55 80 80 40 T170 12" fill="none" stroke="#527b75" stroke-width="8"/>'+s.stops.map((n,i)=>'<circle cx="'+[38,95,163][i]+'" cy="'+[66,42,17][i]+'" r="7" fill="'+(i<step?'#edc177':'#546063')+'"/>').join('');$('body').append(m)}action('Geri dön',step===4&&!roaming?finish:play)}
function menu(){if(mode==='walk'){enterMenu();MirasUI.menu.open()}}   // Miras. Haritası: ortak ≡ menü (miras-ui)
function reset(){roaming=false;photos.length=0;try{localStorage.removeItem(key+'-album')}catch{}step=0;save();here.x=0;here.z=10;yaw=pitch=0;intro()}
function finish(){roaming=false;panel('done','Saha defteri tamamlandı',s.end,'Üç durağın kaydı defterinde. Mekânı kendi hızında gezmeye devam edebilirsin.');action('Serbest gez',()=>{roaming=true;play()});action('Defterimi incele',journal);action('Yeniden oyna',reset)}
const photoTargets=[[-3.8,1.78,-6],[-7.3,.15,-5],[-10,3,-13]];
let shutter=false, roaming=false, photoReady=false, pendingRound=0;
const taskNames={
 'Çankırı':'Yankıyı yakala','Kırıkkale':'Vizörü aç','Kayseri':'Siparişi hazırla',
 'Sivas':'Deseni birleştir','Aksaray':'Manzarayı kaydet','Karaman':'Mekânı keşfet','Niğde':'Ayrıntıyı incele'
};
const verb=taskNames[s.city];
function complete(){step=4;save();tone(620);finish()}
function record(){
 if(pendingPhoto){photos[step]=pendingPhoto;pendingPhoto=null;try{localStorage.setItem(key+'-album',JSON.stringify(photos))}catch{}}
 const n=goal();step++;save();tone(515);panel('record','Deftere eklendi',n.name,n.fact);
 action(step===3?'Keşfi tamamla':'Sonraki durak',step===3?complete:play);
}
function scan(){
 panel('task','Akustik tarayıcı',goal().name,'Işık altın bandın içindeyken darbeyi gönder. İki yankı örneğin kaydını tamamlar.');
 const meter=document.createElement('div');meter.className='meter';
 const band=document.createElement('span'),needle=document.createElement('i');meter.append(band,needle);$('body').append(meter);
 const feedback=tag('p','0 / 2 yankı');feedback.setAttribute('aria-live','polite');$('body').append(feedback);
 let hits=0,value=0;const token=++pendingRound;
 function center(){return [.33,.64,.45,.72][(step+hits)%4]}
 function paint(t){if(mode!=='task'||token!==pendingRound)return;value=.5+.47*Math.sin(t*.0015+step);needle.style.left=value*100+'%';band.style.left=(center()-.13)*100+'%';requestAnimationFrame(paint)}
 paint(performance.now());
 action('Darbe gönder',()=>{if(Math.abs(value-center())>.13){feedback.textContent='Bant dışı · yeniden dene';return}if(++hits===2)return record();feedback.textContent='1 / 2 yankı · yeni bandı izle';tone(390)});
 action('Çevreye dön',play)
}
function shipment(){
 const goods=['Dokuma','Tablet','Mühür'],order=[[2,1,0],[1,2,1],[2,1,2]][step],counts=[0,0,0];
 panel('task','Kültepe · sipariş tezgâhı',goal().name,'Sipariş fişi · '+goods.map((g,i)=>order[i]+' '+g.toLocaleLowerCase('tr')).join(' / '));
 const tray=tag('div','');tray.className='tray';$('body').append(tray);
 const feedback=tag('p','Tezgâhtaki malzemelere dokunarak sandığı doldur.');$('body').append(feedback);
 function draw(){tray.replaceChildren(...goods.map((g,i)=>tag('span',g+' × '+counts[i])))}
 goods.forEach((g,i)=>action('+ '+g,()=>{counts[i]=Math.min(6,counts[i]+1);draw()}));draw();
 action('Sandığı teslim et',()=>{if(counts.every((n,i)=>n===order[i]))return record();feedback.textContent='Fişle sandık uyuşmuyor. Sandığı boşaltıp yeniden paketle.'});
 action('Sandığı boşalt',()=>{counts.fill(0);draw()});action('Çevreye dön',play)
}
function pattern(){
 panel('task','Taş ustasının eskizi',goal().name,'Her parçayı dokunarak çeyrek tur döndür. Sol uçtan sağ uca kesintisiz bir çizgi kur.');
 const grid=tag('div','');grid.className='tiles';$('body').append(grid);
 const rotations=[1+(step%2),2,3];
 // Three horizontal panels share a wave that meets at the same heights on either side.
 const paths=['M0 50 Q23 50 36 30 Q60 5 100 30','M0 30 Q40 62 60 45 Q85 22 100 65','M0 65 Q24 86 53 60 Q77 37 100 50'];
 const info=tag('p','Soldaki ve sağdaki altın noktaları birleştir.');$('body').append(info);
 paths.forEach((d,i)=>{const b=tag('button','');b.setAttribute('aria-label',(i+1)+'. parçayı döndür');b.innerHTML='<svg viewBox="0 0 100 100"><path d="'+d+'" fill="none" stroke="#efc579" stroke-width="7"/></svg>';const svg=b.firstChild;
 function draw(){svg.style.transform='rotate('+rotations[i]*90+'deg)'}draw();b.onclick=()=>{rotations[i]=(rotations[i]+1)%4;draw();tone(240+i*40)};grid.append(b)});
 action('Çizgiyi kontrol et',()=>{if(rotations.every(v=>v===0))record();else info.textContent='Birleşmeyen uçlar var. Yan yana gelen çizgilere bak.'});action('Çevreye dön',play)
}
function photoGuide(){
 const v=new T.Vector3(...photoTargets[step]);camera.updateMatrixWorld();v.project(camera);
 photoReady=Math.abs(v.x)<.31&&Math.abs(v.y)<.27&&v.z>-1&&v.z<1;
 $('goal').textContent=goal().name+' · fotoğraf';$('bearing').textContent=photoReady?'Kadraj hazır · E ile çek':'İşareti ortala · fareyle veya ok tuşlarıyla bak';
 stage.marker.position.set(...photoTargets[step]);$('use').hidden=false;$('use').textContent='Fotoğraf çek · E';$('reticle').classList.toggle('ready',photoReady)
}
function photo(){
 if(!shutter){shutter=true;$('reticle').hidden=false;update();return}
 if(!photoReady){$('bearing').textContent='İşaret henüz kadrajda değil';return}
 stage.marker.visible=false;renderer.render(scene,camera);const cut=document.createElement('canvas');cut.width=480;cut.height=Math.round(480*cv.height/cv.width);cut.getContext('2d').drawImage(cv,0,0,cut.width,cut.height);pendingPhoto=cut.toDataURL('image/jpeg',.76);record()
}
function use(){
 if(mode!=='walk'||roaming||$('use').hidden)return;
 if(step===3)return complete();
 if(s.city==='Kırıkkale')return photo();
 if(s.city==='Çankırı')return scan();
 if(s.city==='Kayseri')return shipment();
 if(s.city==='Sivas')return pattern();
 record()
}

$('journal').onclick=()=>{if(mode==='walk')journal()};$('pause').onclick=()=>{if(mode==='walk')menu()};$('use').onclick=use;
addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)&&mode==='walk')e.preventDefault();if(e.repeat&&['KeyE','Escape','KeyJ'].includes(e.code))return;if(mode==='walk'){keys.add(e.code);if(e.code==='KeyE')use();if(e.code==='KeyJ')journal();if(e.code==='Escape')menu()}else if(e.code==='Escape'&&['task','journal','menu'].includes(mode))play()});addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>{if(mode==='walk')menu()});
const cv=$('view'),finePointer=matchMedia('(pointer:fine)');
function look(dx,dy){const k=MirasUI.settings.get().sensitivity;yaw-=dx*.0033*k;pitch=T.MathUtils.clamp(pitch-dy*.0031*k,-1.25,1.25)}
// Miras. Haritası: imleç kilidi isteğe bağlı (Menü › Ayarlar › İmleç kilidi); varsayılan: fareyi basılı tutup sürükleyerek bak
const wantsLock=()=>{try{return !!JSON.parse(localStorage.getItem('miras-oyun-ayarlari')||'{}').pointerLock}catch{return false}};let mdrag=false;addEventListener('mouseup',()=>{mdrag=false});
function lockMouse(){if(!wantsLock()||!finePointer.matches||document.pointerLockElement===cv||!cv.requestPointerLock)return;
 try{const result=cv.requestPointerLock();result?.catch(()=>{})}catch{}}
document.addEventListener('mousemove',e=>{if(mode==='walk'&&finePointer.matches&&(document.pointerLockElement===cv||(mdrag&&(e.buttons&1))))look(e.movementX,e.movementY)});
document.addEventListener('pointerlockchange',()=>{document.body.classList.toggle('captured',document.pointerLockElement===cv);if(document.pointerLockElement!==cv&&mode==='walk'&&hadLock)menu();hadLock=document.pointerLockElement===cv});
let hadLock=false;
cv.onpointerdown=e=>{if(mode!=='walk')return;if(e.pointerType==='mouse'){if(document.pointerLockElement===cv)use();else if(wantsLock())lockMouse();else mdrag=true;return}cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
cv.onpointermove=e=>{if(e.pointerType==='mouse'||!drag||mode!=='walk')return;look((e.clientX-drag[0])*1.4,(e.clientY-drag[1])*1.4);drag=[e.clientX,e.clientY]};
cv.onpointerup=cv.onpointercancel=()=>drag=null;

const pad=$('stick');function joy(e){const b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,l=Math.max(30,Math.hypot(x,y));stickX=x/l;stickY=-y/l;pad.firstElementChild.style.transform='translate('+stickX*28+'px,'+(-stickY*28)+'px)'}pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);joy(e)};pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))joy(e)};pad.onpointerup=pad.onpointercancel=()=>{stickX=stickY=0;pad.firstElementChild.style.transform=''};
let lastDrawMode='';function frame(ms){const dt=Math.min(.08,(ms-last)/1000);last=ms;clock+=dt;if(mode!=='walk'&&lastDrawMode===mode){requestAnimationFrame(frame);return}lastDrawMode=mode;if(mode==='walk'){if(!muted&&clock>(stage.nextSound||0)){stage.nextSound=clock+3.5;if(s.cave){tone(195,.33,.012);setTimeout(()=>tone(195,.23,.005),160)}else if(s.city==='Kayseri'){tone(175,.14,.015)}else{tone(940,.1,.009);setTimeout(()=>tone(1160,.14,.007),120)}}if(shutter)pitch=T.MathUtils.clamp(pitch+dt*(Number(keys.has('ArrowUp'))-Number(keys.has('ArrowDown'))),-1.25,1.25);yaw+=dt*1.6*(Number(keys.has('ArrowLeft'))-Number(keys.has('ArrowRight')));const f=Number(keys.has('KeyW')||(!shutter&&keys.has('ArrowUp')))-Number(keys.has('KeyS')||(!shutter&&keys.has('ArrowDown')))+stickY,r=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+stickX,l=Math.max(1,Math.hypot(f,r)),v=5*dt/l;const x=here.x+(r*Math.cos(yaw)-f*Math.sin(yaw))*v,z=here.z+(-f*Math.cos(yaw)-r*Math.sin(yaw))*v;if(stage.walk(x,here.z))here.x=x;if(stage.walk(here.x,z))here.z=z;if((f||r)&&clock-lastStep>.43){tone(s.cave?92:120,.08,.022);lastStep=clock}update()}camera.position.set(here.x,1.72,here.z);camera.rotation.set(pitch,yaw,0,'YXZ');stage.animate(clock);renderer.render(scene,camera);requestAnimationFrame(frame)}
// ---- Miras. Haritası ortak arayüzü (public/miras-ui): ≡ menü, görev rozeti, etkileşim istemi, ortak ayarlar ----
MirasUI.init({accent:'#b8742e'});
let gestured=false;
function applySound(st){muted=st.muted;window.__vol=st.volume/.8;if(!muted&&gestured&&!ctx){ctx=new AudioContext();ctx.resume()}}
MirasUI.settings.on(applySound);
addEventListener('pointerdown',()=>{gestured=true;applySound(MirasUI.settings.get())},{once:true});
addEventListener('keydown',()=>{gestured=true;applySound(MirasUI.settings.get())},{once:true});
function enterMenu(){mode='menu';shutter=false;photoReady=false;$('reticle').hidden=true;keys.clear();stickX=stickY=0;$('stick').firstElementChild.style.transform='';drag=null;document.exitPointerLock?.();$('hud').hidden=$('stick').hidden=$('use').hidden=true}
MirasUI.menu.configure({help:[{icon:'walk',text:'WASD ya da sol çubukla yürü'},{icon:'mouse',text:'Fareyi basılı tutup sürükle ya da ekranı sürükle: bak'},{icon:'search',text:'Duraktaki işarete yaklaş, E ile incele'},{icon:'help',text:'J: saha defteri · Esc: menü'}],
 extra:[{label:'Saha defteri',icon:'search',run:()=>journal()}],onClose:()=>play(),onRestart:()=>reset()});
MirasUI.topButton({label:'Defter',aria:'Saha defteri',run:()=>{if(mode==='walk')journal()}});
function syncUI(){const hudOn=!$('hud').hidden&&mode==='walk';
 MirasUI.objective(hudOn?{label:$('goal').textContent,sub:roaming?'':$('bearing').textContent,done:roaming?undefined:Math.min(step,3),total:roaming?undefined:3}:null);
 const u=$('use');if(mode==='walk'&&!u.hidden&&u.textContent)MirasUI.prompt(u.textContent.replace(/\s*·\s*E$/,''),use);else MirasUI.prompt(null)}
for(const id of ['hud','use','overlay'])new MutationObserver(syncUI).observe($(id),{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden']});
try{renderer=new T.WebGLRenderer({canvas:cv,antialias:true});renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));scene=new T.Scene();camera=new T.PerspectiveCamera(63,1,.05,150);stage=world(T,scene,s);function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false)}resize();addEventListener('resize',resize);intro();requestAnimationFrame(frame)}catch(e){panel('error','Görüntü başlatılamadı','3B alan açılamadı','WebGL destekli bir tarayıcıda donanım hızlandırmayı açıp yeniden deneyebilirsin.');console.error(e)}
})();
