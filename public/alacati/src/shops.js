import * as T from 'three';
import {shops,interactionTargets} from './shops-data.js';import {localBox} from './architecture.js';
import {box,cylinder,branch,mesh,batch,flowerGeometry} from './geometry.js';
import {shopMaterials,textPanel,cup,table,counter,easel,ceilingLamp,garment,flowerFamily,fabricAwning} from './shop-assets.js';

export function createShops(scene,m){shopMaterials(m);const boxes=[],models=[];
 for(const shop of shops){const b=shop.building,root=new T.Group();root.name=shop.name+' · işletme';const origin=shop.toWorld({x:0,t:0});root.position.set(origin.x,0,origin.z);root.rotation.y=b.rotation;scene.add(root);const inside=new T.Group(),outside=new T.Group();outside.position.y=-.055;root.add(inside,outside);
 if(shop.type==='coffee'||shop.type==='restaurant')box(outside,m.road,0,.09,3.5,shop.type==='coffee'?17:14.5,.06,6.6);
 const addBox=(id,x,t,w,d,height=1.15,tag='furniture')=>boxes.push(localBox(b,x,shop.front+t,w,d,{id:shop.id+'-'+id,building:b.id,tag,minY:.12,maxY:height}));
 const addTable=(p,out=false,i=0)=>{const group=out?outside:inside,r=table(group,m,p.x,p.t,p.size,shop.type==='restaurant',shop.type==='coffee'&&i===0);addBox((out?'outside':'inside')+'-table-'+i,p.x,p.t,p.size,.8,.92);for(const sign of [-1,1])addBox((out?'outside':'inside')+'-chair-'+i+'-'+sign,p.x+sign*r.separation,p.t,.48,.53,1.14);};
 for(const [i,p] of (shop.tables||[]).entries())addTable(p,false,i);for(const [i,p] of shop.outdoor.entries())addTable(p,true,i);
 const ceiling=shop.interior.ceiling;
 for(const x of [-1.25,1.25])ceilingLamp(inside,m,x,-2.2,Math.min(2.75,ceiling-.5));
 // A continuous baseboard makes the existing room shell and its contents read as one space.
 box(inside,m.wood,0,.21,-5.86,shop.interior.width-.25,.18,.07);
 for(const sign of [-1,1])box(inside,m.wood,sign*(shop.interior.width/2-.13),.21,-3,.07,.18,5.75);

 if(shop.type==='coffee'){
  counter(inside,m,shop.counter);addBox('counter',shop.counter.x,shop.counter.t,shop.counter.w,shop.counter.d,1.18,'counter');
  // Two-group espresso machine, portafilters, drip tray and separate grinder.
  box(inside,m.steel,-.65,1.4,-4.45,1.12,.46,.55);box(inside,m.dark,-.65,1.39,-4.15,1.03,.25,.03);box(inside,m.steel,-.65,1.18,-4.08,1.14,.055,.35);
  for(const x of [-.93,-.4]){const head=cylinder(inside,m.steel,x,1.34,-4.08,.055,.11);head.rotation.x=Math.PI/2;box(inside,m.dark,x,1.3,-3.98,.035,.035,.22);cup(inside,m,x,1.21,-4.05);cylinder(inside,m.brass,x,1.48,-4.13,.027,.03);}
  for(let i=0;i<3;i++)cup(inside,m,-.98+i*.29,1.64,-4.45);
  cylinder(inside,m.dark,.4,1.29,-4.5,.14,.3);cylinder(inside,m.showGlass,.4,1.63,-4.5,.14,.36,.18);cylinder(inside,m.coffee,.4,1.58,-4.5,.13,.22,.16);box(inside,m.steel,.4,1.13,-4.45,.38,.08,.42);
  // Pastry display at the other end of the same counter.
  box(inside,m.wood,2.1,1.21,-4.45,1.1,.12,.58);box(inside,m.showGlass,2.1,1.48,-4.45,1.08,.48,.56);for(const x of [1.8,2.12,2.43]){cylinder(inside,m.paper,x,1.32,-4.45,.105,.12,.09);cylinder(inside,m.vanilla,x,1.395,-4.45,.1,.04,.07);}
  for(const y of [1.55,2.05,2.55]){box(inside,m.wood,.7,y,-5.73,3.8,.065,.3);for(let i=0;i<8;i++)cup(inside,m,-.9+i*.43,y+.04,-5.65,i%2);}
  textPanel(inside,m,['MAVİ FİNCAN','Espresso · Filtre kahve','Türk kahvesi','Limonlu kek · Kurabiye'],3,1.95,-5.82,1.2,1.15);
  box(inside,m.wood,-3.35,.48,-3.25,.5,.65,1.8);box(inside,m.fabricSage,-3.32,.85,-3.25,.52,.1,1.7);addBox('wall-seat',-3.35,-3.25,.5,1.8,.95);
  easel(outside,m,['MAVİ FİNCAN','Kahve molası','Espresso','Filtre kahve','Günün keki'],-6,1.4);addBox('menu',-6,1.4,.72,.45,1.5);
  fabricAwning(outside,m,0,2.98,.85,7.5,1.6);
 }
 if(shop.type==='icecream'){
  const c=shop.counter;box(outside,m.turquoise,c.x,.55,c.t,c.w,.85,c.d);box(outside,m.steel,c.x,.99,c.t,c.w+.06,.07,c.d+.08);addBox('display',c.x,c.t,c.w+ .06,c.d+ .08,1.52,'display');
  const flavors=['lemon','strawberry','chocolate','vanilla','pistachio','berry'];
  for(let i=0;i<6;i++){const x=c.x+(i%3-1)*.88,t=c.t+(i<3?.28:-.28);box(outside,m.steel,x,1.05,t,.79,.12,.43);box(outside,m[flavors[i]],x,1.12,t,.71,.1,.35);for(let j=0;j<4;j++){const scoop=mesh(outside,flowerGeometry,m[flavors[i]],x+(j%2-.5)*.29,1.18,t+(j<2?-.07:.07));scoop.scale.set(.19,.09,.13);}}
  for(const side of [-1,1]){box(outside,m.showGlass,c.x+side*(c.w/2),1.28,c.t,.025,.55,c.d);box(outside,m.steel,c.x+side*(c.w/2),1.5,c.t,.035,.035,c.d);}
  const glass=box(outside,m.showGlass,c.x,1.38,c.t+.55,c.w,.6,.022);glass.rotation.x=-.18;box(outside,m.steel,c.x,1.65,c.t+.49,c.w,.035,.045);box(outside,m.showGlass,c.x,1.62,c.t,c.w,.02,c.d);
  textPanel(outside,m,['LİMON · ÇİLEK · ÇİKOLATA','SAKIZ · FISTIK · BÖĞÜRTLEN'],c.x,.67,c.t+.62,2.7,.36,false);
  // Cone stand and the preparation counter behind the shop window.
  box(inside,m.wood,1.2,.55,-2.7,3.1,.88,.68);box(inside,m.wood,1.2,1.0,-2.7,3.3,.13,.8);for(const x of [.15,.55,.95]){cylinder(inside,m.paper,x,1.25,-2.5,.018,.32,.1);cylinder(inside,m.porcelain,x,1.42,-2.5,.04,.02);}addBox('prep',1.2,-2.7,3.3,.8,1.15);
  for(const y of [1.5,2.1]){box(inside,m.wood,1.3,y,-5.65,4,.07,.4);for(let i=0;i<7;i++)cylinder(inside,i%2?m.porcelain:m.ceramic,-.2+i*.45,y+.15,-5.58,.075,.23);}
  easel(outside,m,['LİMON DONDURMA','Altı ayrı tat','Limon · Çilek','Çikolata · Sakız','Fıstık · Böğürtlen'],-4.3,1.4);addBox('menu',-4.3,1.4,.72,.45,1.5);
  box(outside,m.wood,5.8,.59,1.35,2,.12,.55);box(outside,m.wood,5.8,.85,1.08,2,.6,.1);for(const x of [5.1,6.5])box(outside,m.metal,x,.34,1.35,.06,.55,.5);addBox('bench',5.8,1.35,2,.65,1.2);
 }
 if(shop.type==='florist'){
  counter(inside,m,shop.counter);addBox('counter',shop.counter.x,shop.counter.t,shop.counter.w,shop.counter.d,1.18,'counter');
  for(const y of [.28,.66])box(outside,m.wood,1.2,y,1.2,2.45,.09,.95);for(const x of [.07,2.33])box(outside,m.wood,x,.36,1.2,.07,.7,.82);addBox('display',1.2,1.2,2.5,1,1.65,'display');
  flowerFamily(outside,m,1.2,.71,1.2,'pink',.75);flowerFamily(outside,m,.35,.71,1.2,'leaf',.6);flowerFamily(outside,m,2.05,.71,1.2,'purple',.65);
  for(const [i,x] of [-3.2,3.2,4.4].entries()){flowerFamily(outside,m,x,.1,1.25,i===0?'tall':i===1?'leaf':'purple',i===0?1:.8);addBox('planter-'+i,x,1.25,.52,.52,1.55,'planter');}
  box(outside,m.wood,3.2,.27,1.3,.7,.5,.65);flowerFamily(outside,m,3.2,.55,1.3,'leaf',.8);
  // Bouquet wrapping station, paper rolls, small shelves and watering can.
  for(let i=0;i<3;i++)flowerFamily(inside,m,-1+i*.8,1.18,-4.6,i%2?'purple':'pink',.5);
  for(let i=0;i<3;i++){const roll=cylinder(inside,m.paper,1.7+i*.23,1.26,-4.55,.08,.42);roll.rotation.z=Math.PI/2;}
  for(const y of [1.25,1.95]){box(inside,m.wood,-2,y,-5.7,1.7,.07,.4);for(let i=0;i<3;i++)flowerFamily(inside,m,-2.55+i*.5,y+.05,-5.63,i%2?'leaf':'purple',.35);}
  cylinder(inside,m.ceramic,2.1,1.4,-4.6,.13,.35);branch(inside,m.ceramic,[2.17,1.32,-4.6],[2.5,1.58,-4.6],.04);branch(inside,m.metal,[1.97,1.5,-4.6],[2.12,1.76,-4.6],.02);
  textPanel(inside,m,['ADA ÇİÇEK','Saksılar · Buketler','Biraz renk, biraz Ege'],.4,2.05,-5.82,2,1,false);
 }
 if(shop.type==='boutique'){
  counter(inside,m,shop.counter);addBox('counter',shop.counter.x,shop.counter.t,shop.counter.w,shop.counter.d,1.18,'counter');
  // Main freestanding rail; a wide central aisle stays between it and the entrance.
  for(const x of [.5,2.5]){branch(inside,m.metal,[x,.15,-2.45],[x,2.18,-2.45],.024);box(inside,m.wood,x,.17,-2.45,.5,.08,.65);}branch(inside,m.wood,[.5,2.12,-2.45],[2.5,2.12,-2.45],.035);addBox('display',1.5,-2.45,2.4,.7,2.2,'rack');
  for(const [i,x] of [.75,1.5,2.25].entries())garment(inside,m,x,-2.45,['dress','shirt','trousers'][i],['fabric','fabricPink','fabricSage'][i]);
  // Window display on slim wooden stands, visible directly from the street.
  for(const [i,x] of [.5,1.8].entries()){box(inside,m.wood,x,.17,-.6,.55,.1,.42);branch(inside,m.brass,[x,.2,-.6],[x,2.02,-.6],.014);garment(inside,m,x,-.58,i?'dress':'shirt',i?'fabricBlue':'fabric',1.9);}addBox('window-display',1.15,-.6,2,.45,2.1,'display');
  for(const y of [.65,1.13,1.61]){box(inside,m.wood,-2.72,y,-3.2,.5,.07,2.1);for(let i=0;i<3;i++)for(let k=0;k<3;k++)box(inside,i%2?m.fabricBlue:m.fabric,-2.7,y+.07+k*.045,-3.85+i*.62,.4,.045,.4);}addBox('folded-shelf',-2.72,-3.2,.5,2.2,1.85);
  const mirror=new T.Group();mirror.position.set(-.4,1.35,-5.81);inside.add(mirror);box(mirror,m.wood,0,0,0,1.05,1.9,.07);box(mirror,m.mirror,0,0,.044,.92,1.76,.025);
  box(inside,m.wood,-.8,.4,-4.7,.7,.5,.58);box(inside,m.fabricPink,-.8,.69,-4.7,.7,.09,.58);addBox('seat',-.8,-4.7,.7,.58,.8);
  textPanel(inside,m,['KETEN BUTİK','Yazlık dokular'],1.5,2,-5.82,1.7,.55,false);box(inside,m.wood,1.5,1.24,-4.5,.65,.15,.3);for(let i=0;i<4;i++)cylinder(inside,m.brass,1.2+i*.17,1.35,-4.5,.035,.06);
 }
 if(shop.type==='restaurant'){
  counter(inside,m,shop.counter);addBox('counter',shop.counter.x,shop.counter.t,shop.counter.w,shop.counter.d,1.18,'counter');
  for(const y of [1.55,2.1]){box(inside,m.wood,-4.5,y,-5.73,3.7,.08,.35);for(let i=0;i<7;i++){cylinder(inside,m.porcelain,-5.8+i*.43,y+.08,-5.65,.13,.09);cylinder(inside,m.showGlass,-5.8+i*.43,y+.23,-5.65,.04,.16);}}
  textPanel(inside,m,['SAKIZ SOFRASI','Zeytinyağlılar','Fırın balık · Otlu makarna','Limonlu tatlı'],-4.5,2.7,-5.82,2.7,.75);
  textPanel(inside,m,['AKŞAM MENÜSÜ','İnceleyebilirsin'],-4.5,1.45,-4.12,.6,.4,false);
  easel(outside,m,['SAKIZ SOFRASI','Akşam sofrası','Zeytinyağlılar','Balık · Makarna','Menüyü incele'],-3.6,1.4);addBox('menu',-3.6,1.4,.72,.45,1.55);
  for(const x of [-7,6.9]){flowerFamily(outside,m,x,.1,5.4,'leaf',1.3);addBox('terrace-planter-'+x,x,5.4,.75,.75,1.7,'planter');box(outside,m.wood,x,1.65,5.4,.09,3.2,.09);}
  branch(outside,m.metal,[-7,3.15,5.4],[6.9,3.15,5.4],.012);for(let i=0;i<15;i++){const x=-6.7+i*.94,y=3.12-Math.sin(i/14*Math.PI)*.25;branch(outside,m.metal,[x,3.15,5.4],[x,y-.09,5.4],.008,true);cylinder(outside,m.lamp,x,y-.14,5.4,.046,.11,.055);}
  for(const x of [-6.7,6.6]){box(outside,m.wood,x,2.9,3.1,.08,.1,5.2);branch(outside,m.metal,[x,2.9,.4],[x,3.05,5.4],.02);}fabricAwning(outside,m,0,3.02,.85,7.4,1.6);
 }
 const detailInside=batch(inside),detailOutside=batch(outside);models.push({root,inside,outside,detailInside,detailOutside,shop});
 }
 return {boxes,models,targets:interactionTargets,update(position,quality){for(const model of models){const distance=Math.hypot(position.x-model.root.position.x,position.z-model.root.position.z);model.inside.visible=distance<(quality==='high'?38:28);model.outside.visible=distance<75;model.detailInside.visible=model.detailOutside.visible=distance<(quality==='high'?24:16);}}};
}

