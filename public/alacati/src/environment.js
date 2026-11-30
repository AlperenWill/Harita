import {ENV} from './region-data.js';
import * as T from 'three';
import {box,cylinder,branch,mesh,batch,leafGeometry} from './geometry.js';import {pot,vine} from './plants.js';import {table,textPanel,shopMaterials,flowerFamily} from './shop-assets.js';
import {benchRecords,photoSpot,restArea} from './places-data.js';import {fountainInspection} from './verified-content.js';
export function createEnvironment(scene,m){shopMaterials(m);const root=new T.Group();root.name='Meydan ve üç sokak kimliği';scene.add(root);const boxes=[],targets=[fountainInspection],swings=[];
 const obstacle=(id,x,z,w,d,maxY=2)=>boxes.push({id,tag:id==='P01-fountain'?'fountain':'environment',minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2,minY:0,maxY});
 const planter=(id,x,z,size=1,color=0)=>{pot(root,m,x,z,color,size,.065);obstacle(id,x,z,.65*size,.65*size,1.4*size);};
 // Inlaid stone bands lead from each street mouth into the central paved room.
 box(root,m.stone,0,.045,0,25,.05,25);for(const s of [-1,1]){box(root,m.natural,s*11.9,.077,0,.28,.02,24);box(root,m.natural,0,.077,s*11.9,24,.02,.28);}
 for(let i=0;i<4;i++){const g=new T.Group();g.rotation.y=i*Math.PI/2;root.add(g);box(g,m.cream,0,.082,7.4,1.5,.018,8.2);for(const side of [-1,1])box(g,m.natural,side*.85,.084,7.4,.08,.018,8.2);}
 cylinder(root,m.natural,0,.14,0,2.6,.15);cylinder(root,m.stone,0,.38,0,2.47,.4);cylinder(root,m.dark,0,.587,0,2.2,.025);
 const rim=mesh(root,new T.TorusGeometry(2.34,.18,8,48),m.trim,0,.64,0);rim.rotation.x=Math.PI/2;
 box(root,m.natural,0,1.49,0,1.25,1.85,1.14);box(root,m.trim,0,.78,0,1.46,.2,1.34);box(root,m.trim,0,2.45,0,1.65,.2,1.52);box(root,m.stone,0,2.64,0,1.36,.18,1.28);cylinder(root,m.trim,0,2.89,0,.43,.34,.07);
 // Low relief and staggered corner stones catch the sideways sun.
 for(let j=0;j<5;j++)for(const side of [-1,1])box(root,m.trim,side*.52,.97+j*.25,.585,.18,.15,.09);
 const arch=mesh(root,new T.TorusGeometry(.36,.055,6,24,Math.PI),m.trim,0,1.67,.615);arch.rotation.z=0;
 cylinder(root,m.brass,0,1.57,.76,.045,.38).rotation.x=Math.PI/2;box(root,m.brass,0,1.65,.75,.23,.035,.05);
 obstacle('P01-fountain',0,0,5.2,5.2,3.1);
 for(let i=0;i<12;i++){const a=i*Math.PI/6;flowerFamily(root,m,Math.sin(a)*2.95,.07,Math.cos(a)*2.95,i%2?'purple':'pink',.52);}
 for(const [i,p] of [[-10.8,-10.8],[10.8,-10.8],[-10.8,10.8],[10.8,10.8]].entries())planter('P01-planter-'+i,...p,1.35,i%2);
 // Benches face the fountain or street; their front standing areas stay empty.
 for(const b of benchRecords){const g=new T.Group();g.position.set(b.x,.065,b.z);g.rotation.y=b.rotation;root.add(g);for(let i=0;i<5;i++)box(g,m.wood,0,.5,-.24+i*.12,2.1,.065,.1);for(let i=0;i<4;i++)box(g,m.wood,0,.72+i*.12,-.31,2.1,.085,.075);for(const side of [-1,1]){box(g,m.metal,side*.82,.25,0,.09,.5,.64);box(g,m.metal,side*.82,.77,-.29,.065,1.06,.07);box(g,m.wood,side*1.0,.74,0,.09,.08,.65);}const hx=Math.abs(Math.cos(b.rotation))*1.12+Math.abs(Math.sin(b.rotation))*.37,hz=Math.abs(Math.sin(b.rotation))*1.12+Math.abs(Math.cos(b.rotation))*.37;obstacle(b.id,b.x,b.z,hx*2,hz*2,1.33);if(b.sittable)targets.push({id:b.id,kind:'seat',bench:b,position:{x:b.x+Math.sin(b.rotation)*.25,y:1,z:b.z+Math.cos(b.rotation)*.25},range:3,ignore:[b.id],action:'Otur'});}
 // Quiet garden: accessible off D, without spilling into its five-metre carriageway.
 box(root,m.road,44,.035,42,11,.07,12);box(root,m.road,38.8,.035,43.8,6,.07,3);
 for(const x of [41.5,46.5])for(const z of [40.5,46.5])box(root,m.wood,x,1.66,z,.13,3.2,.13);
 for(let x=41.2;x<47;x+=.48)box(root,m.wood,x,3.3,43.5,.09,.14,6.7);for(const z of [40.4,46.6])box(root,m.wood,44,3.21,z,6.3,.17,.12);
 const pergola=new T.Group();pergola.position.set(41.5,0,40.5);root.add(pergola);vine(pergola,m,{x:0,z:0,height:3.25,width:.8,flower:true});
 cylinder(root,m.wood,48,1.55,45,.2,3.05,.13);for(let i=0;i<7;i++){const a=i*2.399;branch(root,m.wood,[48,2.1,45],[48+Math.sin(a)*1.5,3.4,45+Math.cos(a)*1.5],.065);const leaf=mesh(root,leafGeometry,i%2?m.leaf:m.leafLight,48+Math.sin(a)*1.3,3.8+(i%2)*.3,45+Math.cos(a)*1.3);leaf.scale.set(1.5,1,1.4);}
 cylinder(root,m.metal,48,.49,40,.31,.85);cylinder(root,m.wood,48,.94,40,.35,.09);obstacle('P04-bin',48,40,.7,.7,1.1);
 for(const [i,p] of [[40.6,47.3],[47,47.3],[49,39]].entries())planter('P04-flower-'+i,...p,.95,i%2);
 for(let i=0;i<3;i++){const g=new T.Group();g.position.set(49,0,41+i*1.5);scene.add(g);flowerFamily(g,m,0,.065,0,i%2?'purple':'leaf',1);batch(g);swings.push(g);obstacle('P04-border-'+i,49,41+i*1.5,.55,.55,1.4);}
 // Flower density varies along B; entrances remain clear.
 for(const [i,z] of [41,32,17,7,-4,-28].entries())planter('B-flower-'+i,-39.2,z,i%3===0?1.2:.8,i%2);
 for(const [i,z] of [35,11,-22].entries()){const g=new T.Group();g.position.set(-40,0,z);g.rotation.y=Math.PI/2;root.add(g);vine(g,m,{x:0,z:0,height:3.4,width:.7,flower:true,seed:i});}
 for(const [i,p] of [[-3.1,54],[3.15,45.5],[39.4,5],[39.4,33]].entries())planter('street-pot-'+i,...p,.8,i%2);
 // Square-facing second café entrance: same B03 shell, linked by a paved courtyard.
 box(root,m.road,-17,.035,19,14,.07,12);box(root,m.road,-17.15,.035,17.5,3.4,.07,18);box(root,m.road,-14.6,.035,9,8.5,.07,3.4);
 for(const [i,x] of [-21.5,-12.5].entries()){const patio=new T.Group();patio.position.y=-.055;root.add(patio);const size=1.05,r=table(patio,m,x,19,size,false,true);obstacle('square-cafe-table-'+i,x,19,size,.8,.92);for(const side of [-1,1])obstacle('square-cafe-chair-'+i+'-'+side,x+side*r.separation,19,.48,.53,1.1);}
 for(const [i,p] of [[-11,14],[11,-14],[-31,-32],[31,44],[-4,64],[39,43],[-33,38]].entries()){const [x,z]=p;cylinder(root,m.metal,x,.2,z,.16,.3);cylinder(root,m.metal,x,1.9,z,.052,3.5);branch(root,m.metal,[x,3.45,z],[x+.38,3.62,z],.045);box(root,m.metal,x+.38,3.75,z,.35,.52,.35);box(root,m.lamp,x+.38,3.75,z,.25,.4,.25);cylinder(root,m.metal,x+.38,4.06,z,.3,.16,.035);}
 for(const [x,z,name,line] of [[-32,43,'Çiçekli Sokak','Meydan · Alışveriş'],[31,-32,'Alışveriş Sokağı','Meydan · Sessiz Sokak'],[39,40,'Sessiz Sokak','Dinlenme köşesi'],[-11,4,'Merkez Meydanı','Kahve · Çiçekli Sokak']]){cylinder(root,m.wood,x,1.05,z,.05,2);textPanel(root,m,[name,line],x,1.9,z,2.1,.48);}
 // Exactly one photo spot, aligned with B01 and the receding street.
 cylinder(root,m.turquoise,photoSpot.x,.085,photoSpot.z,.48,.025);cylinder(root,m.brass,3.2,.82,68,.035,1.5);textPanel(root,m,['Fotoğraf noktası','Begonvil Sokağı'],3.2,1.4,68,1.5,.45);targets.push({id:photoSpot.id,kind:'photo',position:{x:1,y:1.2,z:67},range:3.2,action:'Fotoğraf modu'});
 batch(root);
 const waterMat=new T.MeshStandardMaterial({color:0x79aaa5,roughness:.18,metalness:.25,transparent:true,opacity:.82});const water=mesh(scene,new T.RingGeometry(.02,2.15,36,7),waterMat,0,.66,0);water.rotation.x=-Math.PI/2;const original=water.geometry.attributes.position.array.slice();
 const stream=mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0,1.57,.95),new T.Vector3(0,1.4,1.18),new T.Vector3(0,.67,1.43)]),18,.025,6,false),new T.MeshStandardMaterial({color:0xa9ded9,transparent:true,opacity:.7,roughness:.2}));
 const ripples=[];for(let i=0;i<3;i++){const mat=new T.MeshBasicMaterial({color:0xd1e9df,transparent:true,opacity:.3,depthWrite:false});const r=mesh(scene,new T.TorusGeometry(.2,.008,4,30),mat,0,.69,1.43);r.rotation.x=Math.PI/2;r.castShadow=false;ripples.push(r);}
 return {boxes,targets,benches:benchRecords,photoSpot,restArea,update(time){const p=water.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=original[i*3],y=original[i*3+1];p.setZ(i,.012*Math.sin(Math.hypot(x,y)*8-time*2)+.004*Math.sin(x*8+y*5+time));}p.needsUpdate=true;water.geometry.computeVertexNormals();stream.material.opacity=.62+.08*Math.sin(time*9);ripples.forEach((r,i)=>{const phase=(time*.55+i/3)%1;r.scale.setScalar(.2+phase*2.8);r.material.opacity=(1-phase)*.35;});swings.forEach((g,i)=>{g.rotation.z=-Math.sin(time*.7+i)*.018*ENV.wind.x;g.rotation.x=Math.sin(time*.7+i)*.018*ENV.wind.z;});}};
}

