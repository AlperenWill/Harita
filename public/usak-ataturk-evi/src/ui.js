import {spawn,level,canMove,ground,rooms} from './layout.js';
import {exhibits,quests,complete,brochure,architecture,museum} from './content.js';
const key='usak-museum-v1';
export function readSave(){
  try{
    const v=JSON.parse(localStorage.getItem(key));
    if(!v || v.version!==1)return null;
    const clean=(list,valid)=>Array.isArray(list)?[...new Set(list.filter(x=>valid.some(item=>item.id===x)))]:[];
    return {
      version:1,seen:clean(v.seen,exhibits),started:clean(v.started,quests),
      active:quests.some(q=>q.id===v.active)?v.active:null,
      position:v.position,
      quality:['low','medium','high'].includes(v.quality)?v.quality:'medium',
      volume:Number.isFinite(v.volume)?Math.max(0,Math.min(1,v.volume)):.32,
    };
  }catch{return null;}
}
export const fresh=()=>({version:1,seen:[],started:[],active:null,position:{...spawn},quality:matchMedia('(pointer:coarse)').matches?'low':'medium',volume:.32});
export function persist(data){
  try{localStorage.setItem(key,JSON.stringify(data));}catch{return false;}
  return true;
}
export function restore(p,solids){
  if(!p || !['x','y','z','pitch','yaw'].every(k=>Number.isFinite(p[k])) || Math.abs(p.pitch)>1.5 || p.y<0 || p.y>level+.001)return {...spawn};
  if(!canMove(p.x,p.z,p.y,solids) || Math.abs(ground(p.x,p.z,p.y)-p.y)>.03)return {...spawn};
  return {...p};
}
const source=(url)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">Kaynağı aç</a>';
const action=(id,label,primary=false)=>'<button data-action="'+id+'"'+(primary?' class="primary"':'')+'>'+label+'</button>';
const close=()=>'<div class="actions">'+action('resume','Keşfe dön',true)+'</div>';
export function createUI({handle,settings,map}){
  const dialog=document.querySelector('#panel'), body=document.querySelector('#panel-body');
  dialog.addEventListener('cancel',e=>{e.preventDefault();handle('escape');});
  dialog.addEventListener('click',e=>{
    const b=e.target.closest('[data-action]');
    if(b)handle(b.dataset.action);
  });
  body.addEventListener('input',e=>{
    if(e.target.id==='audio')settings('volume',Number(e.target.value));
    if(e.target.id==='quality')settings('quality',e.target.value);
  });
  return {
    close:()=>dialog.close(),
    show(panel,data,entry,hasSave){
      if(!dialog.open)dialog.showModal();
      const buttons=(...items)=>'<div class="actions">'+items.join('')+'</div>';
      if(panel==='home')body.innerHTML='<p class="eyebrow">Dijital müze gezisi · Uşak</p><h1>Atatürk ve Etnografya Müzesi</h1><p>Hisarkapı Uluyolu’ndaki tarihî konağın iki katını gez. Millî Mücadele’nin Uşak’taki izlerini ve yöresel yaşam kültürünü keşfet.</p>'+buttons(hasSave?action('continue','Devam et',true):'',action('new','Keşfe başla',!hasSave),action('settings','Ayarlar'),action('controls','Kontroller'));
      if(panel==='confirm')body.innerHTML='<h2>Yeni keşif başlatılsın mı?</h2><p>Yeni keşif, bu tarayıcıdaki konumu ve keşif ilerlemesini sıfırlar.</p>'+buttons(action('reset','Yeni keşif başlat'),action('home','Vazgeç',true));
      if(panel==='pause')body.innerHTML='<h2>Gezi duraklatıldı</h2>'+buttons(action('resume','Keşfe dön',true),action('settings','Ayarlar'),action('controls','Kontroller'),action('map','Harita'),action('journal','Defter'),action('quests','Görevler'),action('home','Ana menü'));
      if(panel==='settings')body.innerHTML='<h2>Ayarlar</h2><label class="setting">Görüntü kalitesi <select id="quality"><option value="low">Düşük</option><option value="medium">Orta</option><option value="high">Yüksek</option></select></label><label class="setting">Ses düzeyi <input id="audio" type="range" min="0" max="1" step=".01" value="'+data.volume+'"></label>'+buttons(action('mute',data.volume?'Sesi kapat':'Sesi aç'),action('back','Geri',true));
      if(panel==='settings')body.querySelector('#quality').value=data.quality;
      if(panel==='controls')body.innerHTML='<h2>Kontroller</h2><p><strong>Bilgisayar</strong> · WASD veya yön tuşlarıyla yürü. Fareyle bak, Shift ile koş, E ile incele ve Esc ile duraklat. Fareyi kilitlemek için sahneye tıkla.</p><p><strong>Telefon ve tablet</strong> · Sol çubuğu sürükleyerek yürü. Sağ alanda parmağını sürükleyerek bak. Koş düğmesini basılı tut. Yakındaki noktaları İncele düğmesiyle aç.</p>'+buttons(action('back','Geri',true));
      if(panel==='information')body.innerHTML='<p class="eyebrow">'+entry.section+'</p><h2>'+entry.title+'</h2><p>'+entry.body+'</p><p>'+source(entry.url)+'</p>'+close();
      if(panel==='guide')body.innerHTML='<p class="eyebrow">Kurgusal müze rehberi</p><h2>'+entry.title+'</h2><p>'+({entryGuide:'Hoş geldin. Önce konağın geçmişine ve girişteki ahşap doğramaya bakabiliriz.',textileGuide:'Dokuma, giysi ve ev eşyaları geçmişteki gündelik yaşamı anlamamıza yardım eder.',historyGuide:'Bu katta Atatürk’ün Uşak ziyareti ve müzenin üst kat sergisi hakkında konuşabiliriz.'}[entry.id])+'</p>'+buttons(...entry.links.map(id=>action('info-'+id,exhibits.find(e=>e.id===id).title)),action('quests','Keşif görevlerini gör'),action('resume','Konuşmayı bitir',true));
      if(panel==='quests')body.innerHTML='<h2>Keşif görevleri</h2><p>Bir görev seçtiğinde sonraki durak haritada işaretlenir. Önceki keşiflerin sayılır.</p>'+quests.map(q=>{
        const done=data.started.includes(q.id)&&complete(q,data.seen);
        const status=done?'Tamamlandı':data.started.includes(q.id)?'Devam ediyor':'Başlatılabilir';
        const item=(id)=>exhibits.find(e=>e.id===id).title;
        return '<section class="entry"><small>'+status+'</small><h3>'+q.title+'</h3><p>'+q.goal+'</p><p>'+q.ids.map(id=>(data.seen.includes(id)?'✓ ':'○ ')+item(id)).join(' · ')+(q.any?(q.any.some(id=>data.seen.includes(id))?' · ✓ ':' · ○ ')+'Bir etnografya kaydı':'')+'</p>'+
          (done&&q.id!=='notebook'?'':done?action('journal','Defteri aç'):action('quest-'+q.id,data.active===q.id?'Haritada göster':data.started.includes(q.id)?'Görevi seç':'Göreve başla'))+'</section>';
      }).join('')+close();
      if(panel==='journal')body.innerHTML='<h2>Keşif defteri</h2>'+[...new Set(exhibits.map(e=>e.section))].map(section=>{
        const found=exhibits.filter(e=>e.section===section&&data.seen.includes(e.id));
        return '<section class="entry"><h3>'+section+'</h3>'+(found.length?found.map(e=>'<p><strong>'+e.title+'</strong><br>'+e.body+'<br>'+source(e.url)+'</p>').join(''):'<p>Bu bölümdeki bilgi noktalarını keşfet.</p>')+'</section>';
      }).join('')+'<section class="entry"><h3>Kaynaklar</h3><p><a href="'+museum+'" target="_blank" rel="noopener noreferrer">Bakanlık müze kaydı</a><br><a href="'+architecture+'" target="_blank" rel="noopener noreferrer">Uşak İl Kültür ve Turizm Müdürlüğü</a><br><a href="'+brochure+'" target="_blank" rel="noopener noreferrer">Turkish Museums müze broşürü</a></p></section>'+close();
      if(panel==='map'){
        body.innerHTML='<h2>Gezi haritası</h2><p>Parlak nokta konumunu, yeşil nokta rehberi, altın halka seçili görevin sonraki durağını gösterir.</p><canvas width="560" height="400" class="map" role="img" aria-label="Oyun içi müze planı"></canvas>'+buttons(action('map0','Giriş katı'),action('map1','Üst kat'),action('resume','Keşfe dön',true));
        map(body.querySelector('canvas'));
      }
    }
  };
}
export function drawMap(canvas,floor,p,points,target){
  const c=canvas.getContext('2d');
  const x=v=>280+v*31,z=v=>190+v*26;
  c.fillStyle='#202f2a';c.fillRect(0,0,560,400);
  c.fillStyle='#eac78f';c.font='17px system-ui';c.fillText(floor?'Üst kat':'Giriş katı',22,31);
  const visible=rooms.filter(r=>r.floor===floor);
  for(const r of visible){
    c.fillStyle='#31483e';c.fillRect(x(r.x-r.w/2),z(r.z-r.d/2),r.w*31,r.d*26);
  }
  c.lineWidth=3;c.strokeStyle='#c7a878';
  function line(x1,z1,x2,z2){c.beginPath();c.moveTo(x(x1),z(z1));c.lineTo(x(x2),z(z2));c.stroke();}
  line(-7,-5.5,7,-5.5);line(-7,-5.5,-7,5.5);line(7,-5.5,7,5.5);
  line(-7,5.5,floor?7:-1.04,5.5);if(!floor)line(1.04,5.5,7,5.5);
  for(const side of [-2,2]){line(side,-5.5,side,2.075);line(side,4.24,side,5.5);}
  c.fillStyle='#a88159';c.fillRect(x(-.825),z(-4.45),1.65*31,4.1*26);
  c.font='11px system-ui';c.textAlign='center';c.fillStyle='#fff4dd';
  for(const r of visible)c.fillText(r.name,x(r.x),z(r.x===0?4.48:-3.68));
  c.fillText('Merdiven',x(0),z(-2.45));
  if(!floor)c.fillText('Giriş',x(0),z(6.1));
  for(const g of points.filter(g=>g.floor===floor)){
    c.fillStyle='#a9d7bc';c.beginPath();c.arc(x(g.x),z(g.z),5,0,Math.PI*2);c.fill();
  }
  if(target){
    c.strokeStyle='#ffca65';c.lineWidth=3;c.beginPath();c.arc(x(target.x),z(target.z),10,0,Math.PI*2);c.stroke();
  }
  if((p.y>=level/2?1:0)===floor){
    c.fillStyle='#fff8e6';c.beginPath();c.arc(x(p.x),Math.min(380,Math.max(44,z(p.z))),6,0,Math.PI*2);c.fill();
  }
}

