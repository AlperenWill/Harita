import * as T from 'three';import {box,cylinder,mesh,branch,batch} from './geometry.js';
const sphere=new T.SphereGeometry(1,12,9),capsules=new Map(),materials=new Map();
const mat=(color)=>{if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.85}));return materials.get(color);};
function ball(parent,material,x,y,z,sx,sy,sz){const o=mesh(parent,sphere,material,x,y,z);o.scale.set(sx,sy,sz);return o;}
function capsule(parent,material,r,length,x,y,z){const key=r+','+length;if(!capsules.has(key))capsules.set(key,new T.CapsuleGeometry(r,length,4,8));return mesh(parent,capsules.get(key),material,x,y,z);}
// Original articulated human rig. Shared geometries; no inaccessible external model dependency.
export function characterModel(def){const root=new T.Group(),hips=new T.Group();root.name=def.id+' '+def.name;root.add(hips);hips.position.y=.9;root.scale.setScalar(def.height/1.74);
 const skin=mat(def.skin),hair=mat(def.hair),shirt=mat(def.shirt),trousers=mat(def.behavior==='photo'?0xb39d75:0x4f5d61),shoes=mat(0x4c3c30),white=mat(0xf5efe4),black=mat(0x292b29);
 const upper=new T.Group();hips.add(upper);capsule(upper,shirt,.17,.21,0,.3,0).scale.set(1.1,1,.76);ball(upper,trousers,0,-.015,0,.19,.14,.12);cylinder(upper,skin,0,.56,0,.059,.13);if(def.apron){box(upper,mat(def.apron),0,.23,.14,.31,.48,.035);box(upper,mat(def.apron),0,.43,.13,.2,.2,.03);}batch(upper);
 const head=new T.Group();head.position.set(0,.65,0);hips.add(head);ball(head,skin,0,0,0,.151,.19,.143);ball(head,skin,0,-.025,.153,.027,.035,.04);for(const side of [-1,1])ball(head,skin,side*.151,-.025,0,.027,.045,.025);
 const dome=mesh(head,new T.SphereGeometry(1,12,7,0,Math.PI*2,0,Math.PI/2),hair,0,.043,-.01);dome.scale.set(.16,.16,.153);
 if(def.hairstyle==='long')ball(head,hair,0,-.07,-.09,.163,.2,.095);if(def.hairstyle==='bun')ball(head,hair,0,.045,-.17,.08,.082,.07);
 box(head,mat(0x8d5149),0,-.086,.131,.052,.009,.012);for(const side of [-1,1])box(head,hair,side*.058,.041,.132,.045,.009,.013);
 if(def.hat){cylinder(head,mat(0xc8ae75),0,.177,-.01,.222,.025);cylinder(head,mat(0xd9c18a),0,.23,-.01,.145,.11,.13);cylinder(head,mat(0x806c51),0,.19,-.01,.147,.03);}
 batch(head);const eyes=new T.Group();head.add(eyes);for(const side of [-1,1]){ball(eyes,white,side*.057,.004,.134,.028,.017,.014);ball(eyes,black,side*.057,.003,.147,.011,.012,.005);}batch(eyes);
 const arms=[];for(const side of [-1,1]){const shoulder=new T.Group();shoulder.position.set(side*.235,.49,0);hips.add(shoulder);capsule(shoulder,shirt,.06,.17,0,-.12,0);const elbow=new T.Group();elbow.position.y=-.26;shoulder.add(elbow);capsule(elbow,skin,.044,.17,0,-.12,0);const hand=new T.Group();hand.position.y=-.28;elbow.add(hand);ball(hand,skin,0,-.014,.005,.05,.07,.031);for(let i=0;i<4;i++)capsule(hand,skin,.008,.035,(i-1.5)*.018,-.076,.004);capsule(hand,skin,.012,.033,-side*.05,-.027,.015).rotation.z=side*.5;batch(hand);arms.push({shoulder,elbow,hand,side});}
 const legs=[];for(const side of [-1,1]){const thigh=new T.Group();thigh.position.set(side*.105,-.02,0);hips.add(thigh);capsule(thigh,trousers,.075,.25,0,-.19,0);const knee=new T.Group();knee.position.y=-.4;thigh.add(knee);capsule(knee,trousers,.058,.25,0,-.18,0);ball(knee,shoes,0,-.385,.06,.085,.055,.145);legs.push({thigh,knee,side});}
 const right=arms[1].hand;const prop=new T.Group();prop.position.set(0,-.03,.035);right.add(prop);
 if(def.prop==='cloth')box(prop,white,0,0,.04,.14,.12,.03);
 if(def.prop==='cone'){cylinder(prop,mat(0xc6a576),0,.06,.03,.012,.17,.055);ball(prop,mat(0xf0daa0),0,.18,.03,.07,.065,.07);}
 if(def.prop==='flower'){for(let i=0;i<3;i++){branch(prop,mat(0x57734c),[0,-.03,0],[(i-1)*.045,.23,.025],.005);ball(prop,mat(i%2?0xcc6e9c:0xa666ad),(i-1)*.045,.24,.025,.05,.04,.045);}}
 if(def.prop==='hanger'){branch(prop,mat(0x9b7a51),[0,.08,0],[-.11,-.03,0],.009);branch(prop,mat(0x9b7a51),[0,.08,0],[.11,-.03,0],.009);box(prop,shirt,0,-.13,0,.2,.23,.03);}
 if(def.prop==='notebook'){box(prop,mat(0x3f514c),0,.02,.02,.15,.22,.035);box(prop,white,0,.02,.041,.13,.19,.008);}
 batch(prop);
 if(def.behavior==='photo'){const camera=new T.Group();camera.position.set(0,-.02,.3);head.add(camera);box(camera,black,0,0,0,.19,.12,.07);cylinder(camera,black,0,0,.065,.045,.07).rotation.x=Math.PI/2;ball(camera,mat(0x647b82),0,0,.105,.034,.034,.009);batch(camera);}
 return {root,hips,head,eyes,arms,legs,animate(time,{walking=0,talking=false,seated=false,photo=false,phase=0}={}){hips.position.y=seated?.56:.9+(walking?.014*Math.abs(Math.sin(phase)):0);upper.scale.y=1+Math.sin(time*1.7)*.006;head.rotation.x=Math.sin(time*.7)*.018;eyes.scale.y=(time%4.2<.13)?.14:1;
  for(const leg of legs){leg.thigh.rotation.x=seated?-Math.PI/2:Math.sin(phase+(leg.side===1?Math.PI:0))*.48*walking;leg.knee.rotation.x=seated?Math.PI/2:Math.max(0,-Math.sin(phase+(leg.side===1?Math.PI:0)))*.68*walking;}
  for(const arm of arms){arm.shoulder.rotation.z=-arm.side*(photo?.32:.09);arm.shoulder.rotation.x=photo?-1.05:walking?-Math.sin(phase+(arm.side===1?0:Math.PI))*.35:talking?-.22+Math.sin(time*2.7+arm.side)*.12:-.08+Math.sin(time+arm.side)*.025;arm.elbow.rotation.x=photo?-1.25:talking?-.65+Math.sin(time*2)*.16:def.prop?-.35:-.12;}
 }};
}
