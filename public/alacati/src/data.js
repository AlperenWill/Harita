// Metre; dünya X doğu, Z güney. Cephe yönü: 0 güney, PI kuzey.
export const streets=[
 {id:'A',name:'Giriş Sokağı',width:8,points:[[0,76],[0,12.5]]},
 {id:'B',name:'Çiçekli Sokak',width:5,points:[[0,48],[-36,48],[-36,-36]]},
 {id:'C',name:'Alışveriş Sokağı',width:8,points:[[-36,-36],[36,-36]]},
 {id:'D',name:'Sessiz Sokak',width:5,points:[[36,-36],[36,48]]},
 {id:'E',name:'Meydan Bağlantısı',width:8,points:[[-36,0],[36,0],[36,-36]]},
 {id:'F',name:'Dönüş Sokağı',width:5,points:[[36,48],[0,48]]}
];
const raw=[
 ['B01',-10,60,12,13,6.6,Math.PI/2,'begonvil','A'],['B02',10,57,12,15,7.8,-Math.PI/2,'mavi','A'],
 ['B03',-15,32,20,12,8.5,0,'balkon','B','Mavi Fincan'],['B04',-47,27,14,16,6.1,Math.PI/2,'sarmasik','B'],
 ['B05',-48,-14,16,18,7.2,Math.PI/2,'avlu','B'],['B06',-22,-26,18,12,8.6,Math.PI,'kose','C','Limon Dondurma'],
 ['B07',3,-47,16,14,6.5,0,'begonvil','C','Ada Çiçek'],['B08',25,-47,16,14,7.4,0,'mavi','C','Keten Butik'],
 ['B09',23,-22,15,15,8.8,0,'kose','E','Sakız Sofrası'],['B10',47,-10,14,20,8.2,-Math.PI/2,'balkon','D'],
 ['B11',47,26,14,18,6.4,-Math.PI/2,'avlu','D'],['B12',24,59,10,14,6.8,Math.PI,'sarmasik','F']
];
import {architecture,localToWorld,localBox} from './architecture.js';
export const buildings=raw.map(([id,x,z,w,d,height,rotation,type,street,business])=>{const b={id,x,z,w,d,height,rotation,type,street,business,footprint:{x:x-w/2,z:z-d/2,w,d},facade:type,collision:{minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2}};const a=architecture(b);return {...b,variant:a.note,entrance:localToWorld(b,a.court?0:a.door.x,a.depth/2),courtyard:a.court?{...localBox(b,0,a.front+a.court/2,a.width,a.court),depth:a.court}:null,interior:{id:id+'-interior',enabled:!!business,entranceWidth:a.door.width,stage:3,connection:business?'open-door':'future-door',width:a.roomWidth||a.width,depth:Math.min(6,a.houseDepth-1)},exteriorArea:business?{width:a.shopWidth,depth:2.4}:null};});
export const square={x:0,z:0,size:25};
import {benchRecords,photoSpot} from './places-data.js';
export const benches=benchRecords.map(b=>[b.x,b.z,b.rotation]);
export const photoPoint=photoSpot;


