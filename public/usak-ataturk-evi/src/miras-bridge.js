/* Miras. Haritası ortak arayüzü (public/miras-ui) ile oyunun arasındaki köprü. */
const MU=window.MirasUI;
if(MU){
  const $=s=>document.querySelector(s);
  MU.init({accent:'#9a5b3c',home:'../harita'});
  $('#panel')?.classList.add('mu-pnl');$('#stick')?.classList.add('mu-joy');$('#stick i')?.classList.add('mu-knob');
  const G=()=>window.__miras;
  const help=[{icon:'walk',text:'<b>W A S D</b> / oklar ile yürü'},{icon:'mouse',text:'Fareyi basılı sürükleyerek çevrene bak; telefonda sağ tarafı sürükle'},{icon:'search',text:'Bir esere ya da rehbere yaklaşınca <b>E</b> ile incele'}];
  MU.settings.on(s=>{const g=G();if(g)g.settings('volume',s.muted?0:Math.min(1,s.volume));});
  MU.menu.configure({help,
    extra:[{icon:'map',label:'Müze planı',run:()=>G().handle('map')},{icon:'search',label:'Keşif defteri',run:()=>G().handle('journal')},{icon:'help',label:'Görevler',run:()=>G().handle('quests')}],
    onClose:()=>{if(G()?.mode==='pause')G().handle('resume');},onRestart:()=>{MU.menu.close(true);G().handle('new');}});
  window.__muShow=panel=>{
    const g=G();
    if(panel==='home'){
      g.ui.close();MU.menu.isOpen()&&MU.menu.close(true);
      MU.start({kicker:'Uşak · Atatürk Evi',title:'Uşak Atatürk ve Etnografya Müzesi',html:'<p>Atatürk’ün Uşak’ta kaldığı tarihî konağı ve etnografya koleksiyonunu gez; eserleri incele, rehberlerle konuş.</p>',controls:help,note:'Müzenin iç düzeni oyun için yorumlanmıştır; eserler ve bilgiler kaynaklara dayanır.',cta:'Müzeye gir',icon:MU.icons.play,
        extra:g.saved?[{label:'Kayda devam et',run:()=>g.handle('continue')}]:[],onStart:()=>g.handle('new')});
      return true;
    }
    MU.closeStart();
    if(panel==='pause'){g.ui.close();MU.menu.open();return true;}
    if(MU.menu.isOpen())MU.menu.close(true);
    return false;
  };
  function hud(){
    const g=G();
    if(!g||g.mode!=='play'){MU.objective(null);MU.prompt(null);return;}
    MU.objective({label:$('#location')?.textContent||'Müze'});
    const p=$('#prompt');MU.prompt(p&&!p.hidden&&p.textContent.trim()?p.textContent.trim().replace(/^E\s*[·\-]?\s*/,''):null,()=>g.interact());
  }
  setInterval(hud,250);
}
