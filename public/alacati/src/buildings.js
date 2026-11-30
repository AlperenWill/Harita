import * as T from 'three';
import {architecture,wallPanels,WALL,buildingColliders,buildingSurfaces,localBox,localToWorld} from './architecture.js';
import {box,boxGeometry,cylinder,branch,mesh,batch} from './geometry.js';
import {pot,vine} from './plants.js';

const tileGeo=new T.CylinderGeometry(.115,.12,.57,7,1,true,0,Math.PI);
function plank(parent,mat,x,y,z,w,h,d,fine=false){if(w>h){const p=mesh(parent,boxGeometry(h,w,d),mat,x,y,z,fine);p.rotation.z=Math.PI/2;return p;}return box(parent,mat,x,y,z,w,h,d,fine);}
function label(parent,text,x,y,z,m,width=3){const c=document.createElement('canvas');c.width=768;c.height=192;const g=c.getContext('2d');g.fillStyle='#51402e';g.fillRect(0,0,768,192);g.strokeStyle='#bfa877';g.lineWidth=4;g.strokeRect(12,12,744,168);g.fillStyle='#f5e5bb';g.font='46px Georgia';g.textAlign='center';g.fillText(text,384,116);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const mat=new T.MeshStandardMaterial({map:t,roughness:.82});const sign=box(parent,m.wood,x,y,z,width,.69,.13);mesh(parent,new T.PlaneGeometry(width-.08,.61),mat,x,y,z+.071);return sign;}

function shutter(parent,m,x,y,z,width,height,side,openness,paint){const hinge=new T.Group();hinge.position.set(x+side*width/2,y,z+.12);hinge.rotation.y=side*(Math.PI*(.16+openness*.76));parent.add(hinge);const centre=-side*width/4,leafWidth=width/2-.025;
 box(hinge,paint,centre,0,0,leafWidth,height,.065);for(const xx of [centre-leafWidth/2+.045,centre+leafWidth/2-.045])plank(hinge,m.wood,xx,0,.044,.055,height,.035);
 for(const yy of [-height/2+.08,height/2-.08])plank(hinge,paint,centre,yy,.05,leafWidth,.095,.035);
 for(let j=0;j<Math.floor(height/.125)-1;j++){const p=plank(hinge,paint,centre,-height/2+.18+j*.125,.065,leafWidth-.12,.065,.052,true);p.rotation.x=.22;}
 for(const yy of [-height*.33,height*.33])box(hinge,m.metal,side*.035,yy,.06,.11,.12,.04,true);
}
function windowFrame(parent,m,o,{paint=m.wood,openness=.85,panjurs=true}={}){const h=o.top-o.bottom,y=(o.top+o.bottom)/2,w=o.width;
 // The wall is already cut out. Glass sits 16 cm behind the outer face.
 for(const s of [-1,1]){box(parent,m.trim,o.x+s*(w/2+.085),y,.045,.17,h+.25,.5);plank(parent,m.wood,o.x+s*(w/2-.055),y,-.075,.09,h,.1);}
 for(const s of [-1,1])plank(parent,m.wood,o.x,y+s*(h/2-.045),-.075,w,.09,.1);
 box(parent,m.trim,o.x,o.bottom-.055,.13,w+.42,.14,.63);box(parent,m.trim,o.x,o.top+.07,.065,w+.34,.14,.5);
 box(parent,m.glass,o.x,y,-.16,w-.16,h-.15,.025);plank(parent,m.wood,o.x,y,-.055,.05,h-.1,.08);plank(parent,m.wood,o.x,y,-.045,w-.1,.045,.07);
 if(panjurs)for(const side of [-1,1])shutter(parent,m,o.x,y,.22,w,h,side,Math.max(.15,openness+(side===1?-.17:0)),paint);
}
function doorFrame(parent,m,o,{paint=m.wood,open=false,double=true,arch=false}={}){const h=o.top-o.bottom,y=o.bottom+h/2,w=o.width;
 for(const side of [-1,1])box(parent,m.trim,o.x+side*(w/2+.12),y,.02,.24,h+.15,.55);
 box(parent,m.trim,o.x,o.top+.08,.02,w+.48,.2,.57);box(parent,m.trim,o.x,.06,.03,w+.28,.12,.7);
 for(const s of [-1,1])plank(parent,m.wood,o.x+s*(w/2-.045),y,-.045,.09,h,.13);
 plank(parent,m.wood,o.x,o.top-.04,-.045,w,.09,.13);
 const count=double?2:1;for(let k=0;k<count;k++){const side=count===1?1:k===0?-1:1,hinge=new T.Group();hinge.position.set(o.x+side*w/2,o.bottom,0);hinge.rotation.y=open?side*Math.PI*.49:0;parent.add(hinge);const leafWidth=w/count-.035,cx=-side*leafWidth/2;box(hinge,paint,cx,h/2,-.035,leafWidth,h-.035,.09);for(let j=0;j<5;j++)plank(hinge,paint,cx-leafWidth/2+.05+j*(leafWidth-.1)/4,h/2,.025,.018,h-.1,.025,true);for(const yy of [.28,h-.32,h*.48])plank(hinge,paint,cx,yy,.04,leafWidth-.1,.09,.04);for(const yy of [.3,h-.3])box(hinge,m.metal,-side*.09,yy,.06,.19,.08,.035,true);const handleX=cx+side*(leafWidth/2-.13);cylinder(hinge,m.brass,handleX,h*.49,.09,.026,.19);box(hinge,m.brass,handleX,h*.49,.085,.05,.23,.03);}
 if(arch)for(let i=0;i<=10;i++){const a=i*Math.PI/10;const stone=box(parent,m.trim,o.x+Math.cos(a)*(w/2+.13),o.top+.05+Math.sin(a)*.26,.035,.2,.18,.56);stone.rotation.z=-(a-Math.PI/2)*.24;}
}
function balcony(parent,m,a){const w=a.balcony,y=a.floorHeight;box(parent,m.trim,0,y-.05,.68,w,.22,1.52);for(const s of [-1,1]){box(parent,m.trim,s*(w/2-.42),y-.35,.35,.3,.5,.7);branch(parent,m.metal,[s*(w/2-.3),y-.75,.04],[s*(w/2-.3),y-.15,1.2],.035);}
 for(const z of [.1,1.38])plank(parent,m.metal,0,y+1.05,z,w,.055,.055);for(let x=-w/2;x<=w/2+.01;x+=.2)cylinder(parent,m.metal,x,y+.55,1.38,.018,1.02,undefined,true);
 for(const side of [-1,1]){box(parent,m.metal,side*w/2,y+1.05,.75,.055,.055,1.3);for(let z=.15;z<=1.4;z+=.2)cylinder(parent,m.metal,side*w/2,y+.55,z,.018,1.02,undefined,true);}pot(parent,m,-w/2+.45,1,1,.65,y+.07);
}
function roof(root,m,a,b){const w=a.width+.7,d=a.houseDepth+.7,z=(a.front+a.back)/2,h=a.wallHeight,r=a.roofRise;
 box(root,m.trim,0,h-.08,z,w,.2,d);box(root,m.wood,0,h+.045,z,w+.06,.09,d+.06);
 const vertices=[];const tri=(p,q,r)=>vertices.push(...p,...q,...r);const L=-w/2,R=w/2,B=z-d/2,F=z+d/2;
 if(a.roof==='hip'){const rB=B+Math.min(2,d*.2),rF=F-Math.min(2,d*.2);tri([L,h,B],[L,h,F],[0,h+r,rF]);tri([L,h,B],[0,h+r,rF],[0,h+r,rB]);tri([R,h,F],[R,h,B],[0,h+r,rB]);tri([R,h,F],[0,h+r,rB],[0,h+r,rF]);tri([L,h,F],[R,h,F],[0,h+r,rF]);tri([R,h,B],[L,h,B],[0,h+r,rB]);}
 else if(a.roof==='shed'){tri([L,h,B],[L,h,F],[R,h+r,F]);tri([L,h,B],[R,h+r,F],[R,h+r,B]);}
 else{tri([L,h,B],[L,h,F],[0,h+r,F]);tri([L,h,B],[0,h+r,F],[0,h+r,B]);tri([R,h,F],[R,h,B],[0,h+r,B]);tri([R,h,F],[0,h+r,B],[0,h+r,F]);for(const zz of [B+.2,F-.2]){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([L,h,zz,R,h,zz,0,h+r,zz],3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,w/4,0,w/8,r/4],2));geo.computeVertexNormals();const mat=m.plaster;const o=mesh(root,geo,mat);o.material=mat;}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));const uv=[];for(let i=0;i<vertices.length;i+=3)uv.push(vertices[i]/4,vertices[i+2]/4);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();const roofMat=m.roof;roofMat.side=T.DoubleSide;mesh(root,geo,roofMat);
 const roofY=(x,zz)=>a.roof==='shed'?h+r*(x-L)/w:h+r*Math.min(1-Math.abs(x)/(w/2),a.roof==='hip'?Math.min((zz-B)/2,(F-zz)/2):1);
 // Shared barrel tile geometry. Distant view hides this tier, keeping the roof silhouette.
 for(let x=L+.15;x<R;x+=.34)for(let zz=B+.28;zz<F-.1;zz+=.57){const y=roofY(x,zz)+.055;if(y<h+.01)continue;const tile=mesh(root,tileGeo,((Math.round(x*10)+Math.round(zz*10))%3)?m.roof:m.roofLight,x,y,zz,true);tile.rotation.set(Math.PI/2,0,a.roof==='shed'?Math.atan2(r,w):-Math.sign(x)*Math.atan2(r,w/2));}
 for(const s of [-1,1]){branch(root,m.metal,[s*w/2,h-.1,B],[s*w/2,h-.1,F],.055);branch(root,m.metal,[s*(a.width/2+.13),h-.14,B+.25],[s*(a.width/2+.13),.18,B+.25],.045);for(const yy of [1,3,h-1])box(root,m.metal,s*(a.width/2+.13),yy,B+.25,.16,.05,.13,true);}
 // Low chimney, kept below the specified overall height at the ridge.
 box(root,m.natural,w*.25,h+.25,z-.7,.55,.75,.5);box(root,m.trim,w*.25,h+.66,z-.7,.7,.12,.66);
}

export function createBuilding(scene,m,b){const a=architecture(b),root=new T.Group();root.name=b.id+' · '+a.note;root.position.set(b.x,0,b.z);root.rotation.y=b.rotation;scene.add(root);const wallMat=b.type==='sarmasik'?m.natural:b.type==='mavi'?m.cream:m.stone;
 const facade=new T.Group();facade.position.z=a.front;root.add(facade);for(const p of wallPanels(a.width,a.wallHeight,a.openings))box(facade,wallMat,p.x,p.y,-WALL/2,p.w,p.h,WALL);
 for(const o of a.openings){if(o.kind==='door'||o.kind==='balconyDoor')doorFrame(facade,m,o,{paint:b.type==='begonvil'?m.turquoise:m.wood,open:o.open,arch:b.id==='B01'});else windowFrame(facade,m,o,{paint:m[a.accent],openness:a.shutter??.88,panjurs:o.kind!=='display'});}
 if(a.balcony)balcony(facade,m,a);
 const centerZ=(a.front+a.back)/2;
 // Both side façades are modelled, including the street-facing side of corner houses.
 for(const side of [-1,1]){const f=new T.Group();f.position.set(side*a.width/2,0,centerZ);f.rotation.y=side*Math.PI/2;root.add(f);const openings=b.type==='kose'&&side===1?a.cornerOpenings:a.sideOpenings;for(const p of wallPanels(a.houseDepth,a.wallHeight,openings))box(f,wallMat,p.x,p.y,-WALL/2,p.w,p.h,WALL);for(const o of openings)windowFrame(f,m,o,{paint:m[a.accent],openness:.82,panjurs:o.kind!=='display'});if(b.type==='kose'&&side===1){const sx=-(a.houseDepth/2-3);label(f,b.business,sx,a.floorHeight-.22,.35,m,3.5);box(f,m.wood,sx,2.75,.4,4,.12,.85);if(b.id==='B06'){const p=box(f,m.turquoise,sx,2.7,.85,4,.08,1);p.rotation.x=.12;}}}
 if(b.id!=='B03')box(root,wallMat,0,a.wallHeight/2,a.back,a.width,a.wallHeight,WALL);box(root,m.interior,0,a.floorHeight-.08,centerZ,a.width-.4,.16,a.houseDepth-.4);box(root,m.floor,0,.055,centerZ,a.width-.4,.11,a.houseDepth-.4);box(root,m.interior,0,a.wallHeight-.1,centerZ,a.width-.4,.15,a.houseDepth-.4);
 // Stone plinths do not seal the doorway.
 const l=a.door.x-a.door.width/2,r=a.door.x+a.door.width/2;for(const [left,right] of [[-a.width/2,l],[r,a.width/2]])box(facade,m.natural,(left+right)/2,.17,.025,right-left,.34,.45);
 for(const side of [-1,1]){box(root,m.natural,side*(a.width/2+.015),.17,centerZ,.42,.34,a.houseDepth);for(let y=.55;y<a.wallHeight;y+=.44)box(root,m.trim,side*(a.width/2-.14),y,a.front+.03,.4,.27,.46,true);}
 if(b.business){const roomDepth=Math.min(6,a.houseDepth-1),rw=a.shopWidth,roomWidth=a.roomWidth;if(b.id!=='B03')box(root,m.interior,0,a.floorHeight/2,a.front-roomDepth,roomWidth,a.floorHeight,.18);if(b.type!=='kose')for(const side of [-1,1])box(root,m.interior,side*roomWidth/2,a.floorHeight/2,b.id==='B03'?centerZ:a.front-roomDepth/2,.18,a.floorHeight,b.id==='B03'?a.houseDepth:roomDepth);box(root,m.floor,0,.075,a.front-roomDepth/2,roomWidth,.09,roomDepth);
 label(facade,b.business,0,a.door.top+.48,1.7,m,Math.min(5.3,rw-.5));
 const canopyMaterial=b.id==='B08'?m.blue:b.id==='B03'||b.id==='B09'||b.id==='B07'?m.wood:m.turquoise;
 if(b.id==='B07'){for(let x=-rw/2;x<=rw/2;x+=.5)box(facade,m.wood,x,a.door.top+.16,.85,.09,.12,1.6);box(facade,m.wood,0,a.door.top+.16,1.6,rw,.14,.12);}
 else{const canopy=box(facade,canopyMaterial,0,a.door.top+.1,.86,rw,.1,1.55);canopy.rotation.x=.09;if(b.id==='B06')for(let x=-rw/2+.15;x<rw/2;x+=.5){const stripe=box(facade,m.trim,x,a.door.top+.16,.86,.22,.015,1.5,true);stripe.rotation.x=.09;}box(facade,canopyMaterial,0,a.door.top+.02,1.6,rw,.23,.08);}
 for(const x of [-rw/2+.12,rw/2-.12])branch(facade,m.metal,[x,2.18,.03],[x,a.door.top+.03,1.56],.025,true);
 if(b.id==='B03'||b.id==='B09')for(const x of [-rw/2-.15,rw/2+.15]){box(facade,m.metal,x,2.3,.36,.22,.38,.25);box(facade,m.lamp,x,2.3,.4,.15,.27,.18);}
 label(root,b.business,b.id==='B03'?1.8:0,1.55,a.front-roomDepth+.105,m,b.id==='B03'?2.6:3.2);
 // Light bounced from the entrance; no expensive local shadow maps.
 const light=new T.PointLight(0xffd6a0,7,9,2);light.position.set(0,2.25,a.front-2.5);root.add(light);
 }else if(b.id==='B01')label(facade,'Begonvil Sokağı',-4.4,2.8,.29,m,2.2);
 if(b.type==='begonvil'){vine(facade,m,{x:-a.width/2+1.2,z:.3,height:a.wallHeight-.3,width:1.25,seed:1});if(b.id==='B07')vine(facade,m,{x:a.width/2-1,z:.3,height:a.wallHeight-.5,width:.6,seed:2});}
 if(b.type==='sarmasik'){if(b.id==='B04')box(facade,m.plaster,0,a.floorHeight,.025,a.width-.35,.24,.08);vine(facade,m,{x:-a.width/2+1,z:.29,height:a.wallHeight-.2,width:1,flower:false});vine(facade,m,{x:a.width/2-.8,z:.29,height:a.wallHeight-.8,width:.5,flower:false,seed:2});box(facade,m.trim,-a.width/2+1,.17,.55,1.6,.22,.8);box(facade,m.soil,-a.width/2+1,.29,.55,1.4,.035,.63);}
 const decoX=b.business?[-a.shopWidth/2-.7,a.shopWidth/2+.7]:[a.door.x-1.5,a.door.x+1.6];for(let i=0;i<2;i++)pot(facade,m,decoX[i],.7,i,i?.88:1.05);
 if(b.type==='mavi'||b.type==='sarmasik')for(const o of a.openings.filter(o=>o.kind==='window').slice(0,3))pot(facade,m,o.x,.4,1,.42,o.bottom+.02);
 let boxes=buildingColliders(b);if(!a.court){for(const x of decoX)boxes.push(localBox(b,x,a.front+.7,.68,.68,{building:b.id,tag:'planter'}));}
 if(a.court){const gate=a.gate,front=a.depth/2;for(const side of [-1,1]){box(root,m.natural,side*(a.width+gate)/4,.8,front,(a.width-gate)/2,1.6,.32);box(root,m.trim,side*(a.width+gate)/4,1.65,front,(a.width-gate)/2+.05,.14,.48);box(root,m.natural,side*a.width/2,.8,a.front+a.court/2,.32,1.6,a.court);box(root,m.trim,side*gate/2,1.45,front,.4,2.9,.5);}
 const entry=new T.Group();entry.position.z=front;root.add(entry);doorFrame(entry,m,{x:0,bottom:.12,top:2.75,width:gate},{paint:m.wood,open:true,arch:true});box(root,m.road,0,.075,a.front+a.court/2,a.width-.35,.09,a.court);box(root,m.trim,0,.035,front+.4,gate+.4,.07,.9);
 for(const x of [-a.width/2+1,a.width/2-1]){pot(root,m,x,front-1.05,0,1.15,.12);pot(root,m,x,front-2.2,1,.8,.12);}
 box(root,m.wood,a.width/2-1.7,.65,front-3,2.3,.12,.65);box(root,m.wood,a.width/2-1.7,.95,front-3.3,2.3,.6,.1);for(const x of [a.width/2-2.6,a.width/2-.8])box(root,m.metal,x,.34,front-3,.07,.6,.5);
 boxes.push(localBox(b,a.width/2-1.7,front-3,2.4,.8,{building:b.id,tag:'courtSeat'}));
 if(b.id==='B11'){for(const x of [-a.width/2+.6,a.width/2-.6])box(root,m.wood,x,2.5,front-2.5,.1,4.8,.1);for(let x=-a.width/2+.3;x<a.width/2;x+=.6)box(root,m.wood,x,4.9,front-2.5,.075,.12,4.4,true);}
 }
 if(b.id==='B03'){
  const rear=new T.Group();rear.position.z=a.back;rear.rotation.y=Math.PI;root.add(rear);
  const door={...a.door,x:-a.door.x};const openings=[door,{x:-1,bottom:.7,top:2.65,width:3,kind:'display'},...[-6,6].map(x=>({x,bottom:a.floorHeight+.85,top:a.wallHeight-.4,width:1.3,kind:'window'}))];
  for(const p of wallPanels(a.width,a.wallHeight,openings))box(rear,wallMat,p.x,p.y,-WALL/2,p.w,p.h,WALL);
  doorFrame(rear,m,door,{paint:m.wood,open:true});for(const o of openings.filter(o=>o.kind!=='door'))windowFrame(rear,m,o,{paint:m.wood,panjurs:o.kind!=='display'});
  label(rear,'Mavi Fincan · Meydan',0,3.2,.35,m,4.5);box(rear,m.wood,0,2.94,.8,7,.12,1.55);
  const hall=new T.Group();hall.position.z=a.front-6;root.add(hall);for(const p of wallPanels(a.roomWidth,a.floorHeight,[a.door]))box(hall,m.interior,p.x,p.y,0,p.w,p.h,.18);
  for(const side of [-1,1])box(hall,m.wood,a.door.x+side*(a.door.width/2+.05),1.4,.03,.1,2.8,.24);
 }
 roof(root,m,a,b);const details=batch(root);
 return {root,details,boxes,surfaces:buildingSurfaces(b),audit:{id:b.id,type:b.type,variant:a.note,wallThickness:WALL,openings:a.openings.length,shopWidth:a.shopWidth,courtDepth:a.court,interior:b.interior}};
}


