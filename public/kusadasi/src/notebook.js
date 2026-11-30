import { buildings, coastAt, shore, island, causeway, inn, streets, loops, plaza } from './layout.js';
import { completed, quests, actionTitles } from './progress.js';

export function gameMap(player, points, save) {
  const canvas=document.createElement('canvas');
  canvas.width=760; canvas.height=496;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Kıyı, Güvercinada, Kervansaray, sokaklar, işletmeler ve oyuncu yönü');
  const ctx=canvas.getContext('2d');
  const pos=([x,z])=>[(x+224)*2.23,(z+142)*1.98];
  const path=(points,color,width=1,fill=false)=>{
    const [[x,z],...rest]=points.map(pos);
    ctx.beginPath();ctx.moveTo(x,z);
    rest.forEach(([x,z])=>ctx.lineTo(x,z));
    if(fill){ctx.closePath();ctx.fillStyle=color;ctx.fill();}
    else{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
  };
  const tag=(text,x,z,color='#f3e0ba')=>{
    const [a,b]=pos([x,z]);
    ctx.font='600 17px system-ui';
    ctx.textAlign='center';
    ctx.strokeStyle='#1c3435';
    ctx.lineWidth=4;
    ctx.strokeText(text,a,b);
    ctx.fillStyle=color;ctx.fillText(text,a,b);
  };
  ctx.fillStyle='#284e56'; ctx.fillRect(0,0,canvas.width,canvas.height);
  path([...shore.map(([z,x])=>[x,z]),[106,112],[106,-106]],'#746c57',0,true);
  path(island,'#777357',0,true);
  path(causeway,'#bfad88',0,true);
  path(plaza,'#a89c6e',1,true);
  const coast=shore.map(([z])=>[coastAt(z)+4,z]);
  path(coast,'#cdb68b',8);
  for(const s of streets) path(s.points,'#cdb68b',s.width*1.4);
  path(loops[1].slice(-4),'#baa780',4);
  const w=inn.width/2,d=inn.depth/2;
  path([[inn.x-w,inn.z-d],[inn.x+w,inn.z-d],[inn.x+w,inn.z+d],[inn.x-w,inn.z+d]],'#947962',0,true);
  for(const b of buildings) path(b.footprint,'#504d43',0,true);
  const quest=quests.find(q=>q.id===save.active&&!completed(q,save));
  const current=quest?.steps.find(id=>!save.marks.has(id));
  for(const p of points){
    const showCurrent=current===p.id || (current?.startsWith('kahve-')&&p.id==='kahve')
      || (current===p.id+'-cekim') || (current==='foto-sahil'&&p.id==='sahil');
    if(!p.shop&&!save.marks.has(p.id)&&!showCurrent) continue;
    const [x,z]=pos([p.x,p.z]);
    ctx.fillStyle=showCurrent?'#ffcd69':p.shop?'#e5aa73':'#bdc19b';
    ctx.beginPath();ctx.arc(x,z,showCurrent?9:5,0,Math.PI*2);ctx.fill();
  }
  tag('Güvercinada',-148,-98);
  tag('Mendirek',-38,-14);
  tag('Kervansaray',47,28);
  tag('Sahil',-6,56);
  tag('Çarşı',45,-35);
  tag('K',99,-99);
  const [px,pz]=pos([player.x,player.z]);
  ctx.save();ctx.translate(px,pz);ctx.rotate(player.yaw);
  ctx.fillStyle='#fff3d4';ctx.strokeStyle='#20373a';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,-17);ctx.lineTo(9,9);ctx.lineTo(0,5);ctx.lineTo(-9,9);
  ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  return canvas;
}

export const entries = [
  ['Kuşadası','Sahil, mendirek ve tarihî merkez, aralarındaki yön ilişkileri korunarak tek gezide birleştirildi. Bağlantı mesafeleri düzenlendi.'],
  ['Güvercinada','Kültür Portalı iç kaleyi Barbaros Hayrettin Paşa’ya, çevre surlarını İlyas Ağa’ya bağlar. Erken yapım evreleri farklı kaynaklarda farklı anlatılır.'],
  ['Kervansaray','Kültür Portalı 1618 yapım tarihini verir. İki katlı hanın kuzey girişi açık avluya bağlanır.'],
  ['Mimari','Sıva, taş söve ve ahşap doğramanın bir arada kullanıldığı cepheler, Kaleiçi sağlıklaştırma çalışmalarından esinlenen özgün modellerdir.'],
  ['Kıyı yaşamı','Kıyı, sokaklar ve işletmeler farklı seslere ve gündelik hareketlere sahip. İşletmeler ve karakterler kurgusaldır.'],
];
export const links=[
  ['Güvercinada Kalesi · Kültür Portalı','https://kulturportali.gov.tr/turkiye/aydin/gezilecekyer/guvercinada'],
  ['Kervansaray · Kültür Portalı','https://www.kulturportali.gov.tr/turkiye/aydin/gezilecekyer/okuz-mehmetpasa-kervansarayi'],
  ['Kale rölövesi · Emine Tok','https://dergipark.org.tr/tr/download/article-file/152422'],
  ['Kaleiçi · Kuşadası Belediyesi','https://kusadasi.bel.tr/tr/yildirim-caddesi-sokak-sagliklastirma-projesi-p1320'],
];
export function stepName(id, points) {
  return actionTitles[id] ?? points.find(p=>p.id===id)?.title ?? id;
}
