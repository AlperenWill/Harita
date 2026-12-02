/* Miras. Haritası ortak arayüzü (public/miras-ui) ile oyunun arasındaki köprü. */
const MU=window.MirasUI;
if(MU)setTimeout(()=>{
  const $=s=>document.querySelector(s);
  MU.init({accent:'#1d7f86',home:'../harita'});
  const skin=()=>{for(const s of ['#inspection','#adventure-panel','.map-panel'])$(s)?.classList.add('mu-pnl');$('#joystick')?.classList.add('mu-joy');$('#knob')?.classList.add('mu-knob');};
  const help=[{icon:'walk',text:'<b>W A S D</b> ile yürü, <b>Shift</b> ile koş'},{icon:'mouse',text:'Fareyi basılı sürükleyerek çevrene bak; telefonda sağ tarafı sürükle'},{icon:'search',text:'Bir kişiye ya da yapıya yaklaşınca <b>E</b> ile etkileşime gir; <b>M</b> harita, <b>J</b> defter'}];
  const field=(sel,v,type)=>{const n=$(sel);if(!n)return;if(type==='checkbox'){if(n.checked!==v){n.checked=v;n.dispatchEvent(new Event('change',{bubbles:true}));}}else{n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));}};
  MU.settings.on(s=>{field('#sensitivity',Math.min(2,Math.max(.3,s.sensitivity)));field('#soundVolume',Math.round(s.volume*100));field('#soundEnabled',!s.muted,'checkbox');});
  const menu=$('#menu');let started=false,last='';
  MU.menu.configure({help,
    extra:[{icon:'map',label:'Gezi atlası',run:()=>$('#mapButton').click()},{icon:'search',label:'Defter ve görevler',run:()=>dispatchEvent(new KeyboardEvent('keydown',{code:'KeyJ',key:'j'}))}],
    onClose:()=>{if(!menu.hidden)$('#start').click();},onRestart:()=>{location.reload();}});
  function screen(){
    const mapOpen=$('#map')&&!$('#map').hidden;
    const m=mapOpen?'map':menu.hidden?'play':(started?'pause':'start');
    if(m===last)return;last=m;if(m==='play')started=true;
    if(m==='start')MU.start({kicker:'İzmir · Çeşme · Alaçatı',title:'Alaçatı — Altın Saatte Keşif',html:'<p>Taş sokaklarda yavaşla, sokağı dinle. Kişilerle tanış, dükkânları keşfet, sofraya otur ve kendi gezi defterini yaz.</p>',controls:help,note:'Alaçatı’dan esinlenen özgün bir keşif alanıdır; kurgusal mahalle ve karakterler, merkez–kıyı mesafeleri oyun için kısaltılmıştır.',cta:'Geziye başla',icon:MU.icons.play,onStart:()=>$('#start').click()});
    else MU.closeStart();
    if(m==='pause')MU.menu.open();else if(MU.menu.isOpen())MU.menu.close(true);
    skin();
  }
  function hud(){
    if(!menu.hidden||($('#map')&&!$('#map').hidden)){MU.objective(null);MU.prompt(null);return;}
    const q=$('#quest-summary'),r=$('#route-indicator'),loc=$('#location')?.textContent||'',i=$('#interact');
    const quest=q&&!q.hidden&&q.textContent.trim()?q.textContent.trim().slice(0,90):'';
    MU.objective(quest?{label:quest,sub:loc}:{label:loc});
    MU.prompt(i&&!i.hidden&&i.textContent.trim()?i.textContent.trim().replace(/^E\s*[·\-]?\s*/,''):null,()=>i.click());
  }
  new MutationObserver(screen).observe(menu,{attributes:true,attributeFilter:['hidden']});
  setInterval(()=>{screen();hud();skin();},300);
  const h=()=>$('#control-hint');let ht='';setInterval(()=>{const t=h()?.textContent;if(t&&t!==ht)MU.toast(t,'',3500);ht=t||'';},400);
  setTimeout(screen,0);
},0);
