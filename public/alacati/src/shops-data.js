import {buildings} from './data.js';
import {architecture,localToWorld,localBox} from './architecture.js';
// Shop-local coordinates: x across façade, t from threshold (+ outside, - inside), metres.
const definitions=[
 {id:'S01',type:'coffee',name:'Mavi Fincan',buildingId:'B03',npc:{x:.7,t:-5.4},tables:[{x:1.65,t:-1.1,size:.9},{x:1.8,t:-3.1,size:1.1}],outdoor:[{x:-5.5,t:3.7,size:1.1},{x:1.8,t:4.8,size:1},{x:5.7,t:3,size:.9}],counter:{x:.75,t:-4.55,w:4.4,d:.75},visit:{x:-.5,t:-3.6},inspect:{id:'coffee-machine',x:-.65,t:-4.45,y:1.45,title:'Kahve makinesi',action:'Kahve ekipmanını incele',category:'MAVİ FİNCAN · TEZGÂH',body:'İki gruplu espresso makinesi, yanında öğütücü ve fincan ısıtma rafıyla servis tezgâhının merkezinde. Fincanlar üst rafta; küçük ürün vitrini tezgâhın sağ ucunda.',details:'Metal gövde, koyu kontrol paneli ve ahşap tezgâh; aynı köşede üç farklı yüzey bir araya geliyor.'}},
 {id:'S02',type:'icecream',name:'Limon Dondurma',buildingId:'B06',npc:{x:1.1,t:.57},outdoor:[],counter:{x:1.1,t:1.55,w:3,d:1.2},visit:{x:1.1,t:2.9},inspect:{id:'icecream-case',x:1.1,t:1.65,y:1.12,title:'Bir tat seç',action:'Dondurma vitrinini incele',category:'LİMON DONDURMA · GÜNÜN SEÇKİSİ',body:'Cam vitrindeki kaplar altı ayrı tat için düzenlendi. Birini seçip kısa açıklamasını okuyabilirsin.',choices:[{label:'Limon',text:'Açık sarı limon seçkisi; vitrindeki ferah renklerin en açığı.'},{label:'Çilek',text:'Pembe çilek seçkisi; yanında sergilenen çikolata rengiyle belirgin bir karşıtlık oluşturuyor.'},{label:'Çikolata',text:'Koyu kahverengi çikolata seçkisi; küçük metal servis kabında sunuluyor.'},{label:'Sakız',text:'Krem renkli sakız seçkisi; işletmenin sade sunumlarından biri.'},{label:'Fıstık',text:'Açık yeşil fıstık seçkisi; vitrinin arka sırasında.'},{label:'Böğürtlen',text:'Mor böğürtlen seçkisi; vitrinin en koyu meyve rengi.'}]}},
 {id:'S03',type:'florist',name:'Ada Çiçek',buildingId:'B07',npc:{x:-3,t:.55},outdoor:[],counter:{x:.9,t:-4.65,w:3.1,d:.8},visit:{x:1.2,t:2.8},inspect:{id:'flower-display',x:1.2,t:1.2,y:1.12,title:'Pembe begonvil düzenlemesi',action:'Çiçek düzenini incele',category:'ADA ÇİÇEK · SAKSI SEÇKİSİ',body:'Bu saksı düzenlemesinde odunsu dallar, yeşil yapraklar ve pembe kümeler ayrı ayrı modellenmiş. Toprak yüzeyi seramik kabın ağzından görülebiliyor.',details:'Yanındaki ahşap sergide mor çiçekli saksılar ve geniş yapraklı bitkiler de bulunuyor.'}},
 {id:'S04',type:'boutique',name:'Keten Butik',buildingId:'B08',npc:{x:1.5,t:-5.4},outdoor:[],counter:{x:1.5,t:-4.5,w:2.2,d:.75},visit:{x:-.1,t:-2.4},inspect:{id:'summer-rack',x:1.5,t:-2.45,y:1.4,title:'Yazlık dokular',action:'Butik sergisini incele',category:'KETEN BUTİK · YAZ SEÇKİSİ',body:'İnce askılı elbise, kısa kollu üst ve bol paçalı pantolon; üç farklı silüet aynı ahşap askılıkta bir araya geliyor. Eteklerdeki küçük kıvrımlar ve mat yüzeyler kumaş hissini güçlendiriyor.',details:'Vitrindeki açık renkli parçalar sokaktan, katlanmış ürünler ve aksesuar rafı ise içeriden incelenebilir.'}},
 {id:'S05',type:'restaurant',name:'Sakız Sofrası',buildingId:'B09',npc:{x:-4.5,t:-5.4},tables:[{x:-5.25,t:-1.6,size:1.25},{x:1.7,t:-1.5,size:1.2},{x:5.2,t:-1.7,size:1.1},{x:1.7,t:-4.2,size:1.1},{x:5.2,t:-4.2,size:1.2}],outdoor:[{x:-5.3,t:4,size:1.25},{x:1.8,t:4,size:1.1},{x:5.3,t:4,size:1.2}],counter:{x:-4.5,t:-4.55,w:3.6,d:.75},visit:{x:-4.5,t:-3.5},inspect:{id:'restaurant-menu',x:-3.6,t:1.4,y:1.2,title:'Sakız Sofrası menüsü',action:'Restoran menüsünü aç',category:'SAKIZ SOFRASI · AKŞAM SOFRASI',body:'Altın saatte küçük bir sofra. Aşağıdaki seçki bu oyun için hazırlanmış örnek menüdür.',choices:[{label:'Başlangıç',text:'Zeytinyağlı sebze tabağı · Mevsim yeşillikleri · Fırından ekmek'},{label:'Ana yemek',text:'Izgara sebze · Fırın balık · Otlu makarna'},{label:'Tatlı & içecek',text:'Limonlu tatlı · Günün meyvesi · Ev limonatası · Türk kahvesi'}]}}
];
export const shops=definitions.map(s=>{const b=buildings.find(b=>b.id===s.buildingId),a=architecture(b),point=(p)=>({...localToWorld(b,p.x,a.front+p.t),...(p.y===undefined?{}:{y:p.y})});return {...s,building:b,front:a.front,interior:{...localBox(b,0,a.front-3,a.roomWidth,6),width:a.roomWidth,depth:6,ceiling:a.floorHeight-.16},entrance:{...b.entrance,yaw:b.rotation},npcPosition:point(s.npc),furniture:s.outdoor.map(p=>({...p,world:point(p)})),interaction:{...s.inspect,shopId:s.id,buildingId:b.id,position:point(s.inspect),range:3.2,ignore:[s.id+'-counter',s.id+'-display',s.id+'-menu']},visitPoint:point(s.visit),toWorld:point};});
const exteriorFeatures={
 coffee:[{kind:'menu',x:-6,t:1.4,w:.72,d:.45}],
 icecream:[{kind:'display',x:1.1,t:1.55,w:3,d:1.2},{kind:'bench',x:5.8,t:1.35,w:2,d:.65},{kind:'menu',x:-4.3,t:1.4,w:.72,d:.45}],
 florist:[{kind:'flower-display',x:1.2,t:1.2,w:2.5,d:1},...[-3.2,3.2,4.4].map(x=>({kind:'planter',x,t:1.25,w:.52,d:.52}))],
 boutique:[],
 restaurant:[{kind:'menu',x:-3.6,t:1.4,w:.72,d:.45},...[-7,6.9].map(x=>({kind:'planter',x,t:5.4,w:.75,d:.75}))]
};
for(const shop of shops){
 const a=architecture(shop.building);shop.furniture=[...shop.outdoor.map(p=>({...p,kind:'table'})),...exteriorFeatures[shop.type],...[-a.shopWidth/2-.7,a.shopWidth/2+.7].map(x=>({kind:'entrance-planter',x,t:.7,w:.68,d:.68}))].map((p,i)=>({...p,id:shop.id+'-exterior-'+i,world:shop.toWorld(p)}));
 shop.interactionPoints=[shop.interaction];if(shop.type==='restaurant')shop.interactionPoints.push({...shop.interaction,id:'restaurant-menu-inside',position:shop.toWorld({x:-4.5,t:-4.12,y:1.45})});
}
export const interactionTargets=shops.flatMap(s=>s.interactionPoints);





