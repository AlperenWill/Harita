/* Miras. Haritası ortak arayüzü (public/miras-ui) ile oyunun arasındaki köprü. */
const MU=window.MirasUI;
if(MU){
  const $=id=>document.getElementById(id);
  MU.init({accent:'#1d7f86',home:'../harita'});
  $('panel').classList.add('mu-pnl');
  const pad=$('move');pad.classList.add('mu-joy');pad.firstElementChild?.classList.add('mu-knob');
  const G=()=>window.__miras;
  const help=[{icon:'walk',text:'<b>W A S D</b> ile yürü, <b>Shift</b> ile koş'},{icon:'mouse',text:'Fareyi basılı sürükleyerek çevrene bak'},{icon:'search',text:'Bir noktaya yaklaşınca <b>E</b> ile etkileşime gir; telefonda çıkan düğmeye dokun'}];
  function sync(s){const g=G();if(!g)return;Object.assign(g.save.settings,{sensitivity:Math.round(s.sensitivity*100),volume:Math.round(s.volume*100),ambient:Math.round(s.volume*100),muted:s.muted});}
  MU.settings.on(sync);
  MU.menu.configure({help,
    extra:[{icon:'map',label:'Harita',run:()=>$('map').click()},{icon:'search',label:'Keşif defteri',run:()=>$('journal').click()},{icon:'play',label:'Fotoğraf modu',run:()=>$('camera').click()}],
    onClose:()=>{if(G()?.state==='intro')$('continue').click();},onRestart:()=>$('start').click()});
  const intro=$('intro');let last='';
  function screen(){
    const err=$('error');
    const m=intro.hidden?'play':(G()?.inGame?'pause':'start');
    if(m===last&&err.hidden)return;last=m;
    if(m==='start'){
      const resume=!$('continue').hidden;
      MU.start({kicker:'Aydın · Kuşadası',title:'Kuşadası — Kıyıda Bir Gün',html:'<p>Altın saatte kıyıdan çarşıya, Öküz Mehmet Paşa Kervansarayı’na ve mendirekle Güvercinada’ya yürü. Görevler isteğe bağlıdır.</p>',controls:help,note:'Mesafeleri düzenlenmiş keşif haritası; tarihî yapılar kaynaklara göre, sokaklar ve işletmeler yorumlanarak modellendi.',cta:'Keşfe başla',icon:MU.icons.play,
        extra:resume?[{label:'Kayda devam et',run:()=>$('continue').click()}]:[],onStart:()=>{const w=()=>$('start').disabled?setTimeout(w,200):$('start').click();w();}});
    }else MU.closeStart();
    if(m==='pause')MU.menu.open();else if(MU.menu.isOpen())MU.menu.close(true);
    if(!err.hidden&&m!=='play')MU.toast(err.textContent,'bad',6000);
    hud();
  }
  function hud(){
    if(intro.hidden===false||$('hud').hidden||G()?.state!=='play'){MU.objective(null);MU.prompt(null);return;}
    const o=$('objective'),area=$('area').textContent;
    MU.objective(!o.hidden&&o.textContent?{label:o.textContent,sub:area}:{label:area});
    const p=$('prompt');MU.prompt(p.hidden?null:p.textContent,()=>$('interact').click());
  }
  const opt={attributes:true,childList:true,characterData:true,subtree:true};
  new MutationObserver(screen).observe(intro,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(screen).observe($('error'),opt);
  for(const id of ['hud','prompt','objective','area'])new MutationObserver(hud).observe($(id),opt);
  const n=$('notification');new MutationObserver(()=>{if(!n.hidden&&n.textContent)MU.toast(n.textContent,'',3200);}).observe(n,opt);
  setTimeout(screen,0);
}
