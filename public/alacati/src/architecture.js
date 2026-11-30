// All architecture is specified in metres, in building-local space: +Z faces the street.
export const WALL=.38;
const variants={
 B01:{doorX:-1.1,windows:2,roof:'gable',accent:'turquoise',note:'Asimetrik turkuaz çift kapı, kemerli söve ve pembe begonvil'},
 B02:{doorX:1.15,windows:3,roof:'hip',accent:'blue',shutter:.95,note:'Üç pencere aksı, tam açılmış mavi panjurlar ve krem taş'},
 B03:{doorX:-2.15,windows:3,roof:'gable',accent:'wood',balcony:4.4,note:'Ahşap balkon kapısı, taşıyıcılı geniş balkon, kahve vitrini'},
 B04:{doorX:1.4,windows:2,roof:'shed',accent:'wood',note:'Doğal taş, sıva bandı ve pencereyi dolanan sarmaşık'},
 B05:{doorX:0,windows:2,roof:'gable',accent:'wood',gate:3,note:'Doğuya açılan çift kanatlı avlu kapısı, çiçekli taş oturma'},
 B06:{doorX:-1.9,windows:3,roof:'hip',accent:'turquoise',balcony:3.4,note:'Kuzey ve batı cepheli, köşede devam eden dondurmacı vitrini'},
 B07:{doorX:-1.7,windows:3,roof:'hip',accent:'turquoise',note:'Çiçekçi vitrini, mor-pembe çardak begonvili ve kısa saçak'},
 B08:{doorX:-2,windows:2,roof:'gable',accent:'blue',shutter:.3,note:'Yarı kapalı mavi panjurlar, ahşap kapı ve butik vitrini'},
 B09:{doorX:-2.15,windows:2,roof:'hip',accent:'wood',balcony:4.2,note:'Güney ve doğu cephesinde vitrin, köşe balkonlu restoran'},
 B10:{doorX:1,windows:2,roof:'hip',accent:'wood',balcony:3,note:'Dar balkon, yan korkuluklar ve çıkmalı taş konsollar'},
 B11:{doorX:0,windows:3,roof:'shed',accent:'wood',gate:2.8,note:'Batıdan girilen avlu, gölgeli ahşap oturma ve düşük eğimli çatı'},
 B12:{doorX:-1,windows:2,roof:'gable',accent:'wood',note:'Dar cephe, çift sarmaşık gövdesi ve doğal taş kaide'}
};
export function localToWorld(b,x,z){return {x:b.x+Math.cos(b.rotation)*x+Math.sin(b.rotation)*z,z:b.z-Math.sin(b.rotation)*x+Math.cos(b.rotation)*z};}
export function worldToLocal(b,x,z){const dx=x-b.x,dz=z-b.z;return {x:Math.cos(b.rotation)*dx-Math.sin(b.rotation)*dz,z:Math.sin(b.rotation)*dx+Math.cos(b.rotation)*dz};}
export function localBox(b,x,z,w,d,extra={}){const corners=[localToWorld(b,x-w/2,z-d/2),localToWorld(b,x+w/2,z+d/2)];return {minX:Math.min(...corners.map(p=>p.x)),maxX:Math.max(...corners.map(p=>p.x)),minZ:Math.min(...corners.map(p=>p.z)),maxZ:Math.max(...corners.map(p=>p.z)),...extra};}
export function architecture(b){const v=variants[b.id],turned=Math.abs(Math.sin(b.rotation))>.5,width=turned?b.d:b.w,depth=turned?b.w:b.d,roofRise=v.roof==='shed'?.65:.95,wallHeight=b.height-roofRise,floorHeight=wallHeight/2,court=b.type==='avlu'?5:0,front=depth/2-court,back=-depth/2,houseDepth=depth-court;
 const shopWidth=b.business?(b.id==='B03'?7.6:b.id==='B09'?7.4:b.id==='B06'?6.6:6.2):0;
 const door={x:v.doorX,bottom:.12,top:Math.min(2.72,floorHeight-.18),width:b.business?1.65:1.55,kind:'door',open:!!b.business};
 const openings=[door];
 const window=(x,bottom,top,width=1.3,kind='window')=>({x,bottom,top,width,kind});
 if(b.business){openings.push(window(1.15,.52,Math.min(2.6,floorHeight-.32),shopWidth-3.5,'display'));if(width>12){for(const x of [-width/2+2,width/2-2])openings.push(window(x,.95,floorHeight-.5));}}
 else for(let i=0;i<v.windows;i++){const x=(i-(v.windows-1)/2)*(b.id==='B02'?8:width-3)/(v.windows===1?1:v.windows-1);if(Math.abs(x-door.x)>1.8)openings.push(window(x,.95,floorHeight-.4));}
 if(v.balcony){openings.push({x:0,bottom:floorHeight+.12,top:wallHeight-.42,width:1.55,kind:'balconyDoor'});for(const x of [-width*.32,width*.32])openings.push(window(x,floorHeight+.85,wallHeight-.45));}
 else for(let i=0;i<v.windows;i++)openings.push(window((i-(v.windows-1)/2)*(width-3)/(v.windows-1),floorHeight+.85,wallHeight-.4, b.id==='B12'?1.1:1.3));
 const sideOpenings=[window(-houseDepth*.25,1,Math.min(2.5,floorHeight-.4)),window(houseDepth*.24,1,Math.min(2.5,floorHeight-.4)),window(-houseDepth*.25,floorHeight+.85,wallHeight-.4),window(houseDepth*.24,floorHeight+.85,wallHeight-.4)];
 const roomWidth=b.type==='kose'?width:shopWidth;
 const cornerOpenings=[...sideOpenings.filter(o=>o.bottom>floorHeight),window(-(houseDepth/2-3),.55,Math.min(2.6,floorHeight-.35),3.5,'display')];
 return {...v,width,depth,houseDepth,front,back,court,wallHeight,roofRise,floorHeight,shopWidth,roomWidth,door,openings,sideOpenings,cornerOpenings};}
// Exact solid rectangles between holes. The same rectangles drive visual walls and navigation.
export function wallPanels(width,height,openings){const edges=[-width/2,width/2,...openings.flatMap(o=>[o.x-o.width/2,o.x+o.width/2])].sort((a,b)=>a-b);const out=[];for(let i=1;i<edges.length;i++){const left=edges[i-1],right=edges[i];if(right-left<.001||left<-width/2-.001||right>width/2+.001)continue;const mid=(left+right)/2,holes=openings.filter(o=>mid>o.x-o.width/2-.001&&mid<o.x+o.width/2+.001).sort((a,b)=>a.bottom-b.bottom);let y=0;for(const hole of holes){if(hole.bottom>y)out.push({x:mid,y:(y+hole.bottom)/2,w:right-left,h:hole.bottom-y});y=Math.max(y,hole.top);}if(height>y)out.push({x:mid,y:(y+height)/2,w:right-left,h:height-y});}return out;}
export function buildingColliders(b){const a=architecture(b),out=[],add=(x,z,w,d,tag)=>out.push(localBox(b,x,z,w,d,{building:b.id,tag}));
 const half=a.width/2,centre=(a.front+a.back)/2;
 // Windows have solid lower walls; only the open ground door is a walking passage.
 const left=a.door.x-a.door.width/2,right=a.door.x+a.door.width/2;
 if(b.business){add((-half+left)/2,a.front,left+half,WALL,'front');add((right+half)/2,a.front,half-right,WALL,'front');}
 else add(0,a.front,a.width,WALL,'front');
 if(b.id==='B03'){add((-half+left)/2,a.back,left+half,WALL,'back');add((right+half)/2,a.back,half-right,WALL,'back');}else add(0,a.back,a.width,WALL,'back');for(const sign of [-1,1])add(sign*half,centre,WALL,a.houseDepth,'side');
 if(b.business){const roomDepth=Math.min(6,a.houseDepth-1);if(b.id==='B03'){add((-a.roomWidth/2+left)/2,a.front-roomDepth,left+a.roomWidth/2,.18,'roomBack');add((right+a.roomWidth/2)/2,a.front-roomDepth,a.roomWidth/2-right,.18,'roomBack');}else add(0,a.front-roomDepth,a.roomWidth,.18,'roomBack');if(b.type!=='kose')for(const sign of [-1,1])add(sign*a.roomWidth/2,b.id==='B03'?centre:a.front-roomDepth/2,.18,b.id==='B03'?a.houseDepth:roomDepth,'roomSide');}
 if(a.court){const gate=a.gate;for(const sign of [-1,1]){add(sign*(a.width+gate)/4,a.depth/2,(a.width-gate)/2,.32,'courtFront');add(sign*a.width/2,a.front+a.court/2,.32,a.court,'courtSide');}}
 return out;}
export function buildingSurfaces(b){const a=architecture(b),out=[],depth=b.id==='B03'?a.houseDepth:Math.min(6,a.houseDepth-1);if(b.business)out.push(localBox(b,0,a.front-depth/2,a.roomWidth,depth,{height:.12}));if(a.court)out.push(localBox(b,0,a.front+a.court/2,a.width,a.court,{height:.12}));return out;}
