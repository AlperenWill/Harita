import { geometry } from './world.js';
import { coastAt } from './layout.js';

const coats=[[.41,.48,.49],[.67,.50,.37],[.52,.37,.36],[.34,.43,.36],[.70,.64,.49],[.44,.45,.54]];
export function createPeople(shops) {
  const people=[
    ['rehber-ada','Ada rehberi',-84,-27,'guide',[],'Surlar kayalık kıyıyı izler. Patikadan iç kaleye ya da açık deniz manzarasına yürüyebilirsiniz.'],
    ['rehber-han','Han rehberi',43,-2.5,'guide',[],'Ana girişten avluya geçebilirsiniz. İki katlı revaklar, odaların önünde dolaşımı sağlardı.'],
    ['ziyaretci-1','Sahil ziyaretçisi',12,20,'walk',[[13,43],[16,55],[13,43],[12,20]],'Günün son ışığı mendirekten güzel görünüyor.'],
    ['ziyaretci-2','Sahil ziyaretçisi',11,-15,'walk',[[11,-28],[12,-54],[11,-28],[11,-15]],'Sahilden çarşıya açılan geçiş şu tarafta.'],
    ['ziyaretci-3','Avlu ziyaretçisi',41,24,'walk',[[52,24],[52,28],[41,28],[41,24]],'Avlu burada rüzgârdan daha korunaklı.'],
    ['ziyaretci-4','Manzarayı izleyen ziyaretçi',-204,-74,'view',[],'Buradan açık denize doğru bakmayı deneyin.'],
    ['ziyaretci-5','Oturan ziyaretçi',coastAt(-33)+1.9,-33,'sit',[],'Kıyıda biraz dinleniyorum.'],
  ];
  for(const shop of shops) people.push([
    `calisan-${shop.id}`,`${shop.title} çalışanı`,shop.x-1.2,shop.z-1.1,'work',[],
    `Merhaba! ${shop.title} için menüyü ve ürünleri içerideki etkileşim noktasından inceleyebilirsiniz.`,
  ]);
  return people.map(([id,title,x,z,role,route,text], i)=>({
    id,title,x,z,role,route,text,home:{x,z},i,index:0,yaw:role==='view'?-Math.PI/2:(i%3-1)*.7,
  }));
}
export function crowd(people, world) {
  let elapsed=0, result=new Float32Array();
  return function update(dt,player,time,talking,reduceMotion) {
    elapsed+=dt;
    if(elapsed<1/10 && result.length) return result;
    const step=Math.min(.25,elapsed);
    elapsed=0;
    const g=geometry();
    for(const p of people) {
      const range=Math.hypot(p.x-player.x,p.z-player.z);
      if(p.id===talking && range<5) p.yaw=Math.atan2(player.x-p.x,-(player.z-p.z));
      const walk=p.role==='walk' && p.id!==talking && range>1.12;
      if(walk && p.route.length){
        const [tx,tz]=p.route[p.index], vx=tx-p.x,vz=tz-p.z, distance=Math.hypot(vx,vz);
        if(distance<.23) p.index=(p.index+1)%p.route.length;
        else{
          const amount=Math.min(distance,step*(.72+p.i*.04)), x=p.x+vx/distance*amount, z=p.z+vz/distance*amount;
          if(world.canStand(x,z)){
            p.x=x; p.z=z;
            p.yaw=Math.atan2(vx,-vz);
          }else p.index=(p.index+1)%p.route.length;
        }
      }
      if(range>73) continue;
      figure(g,p,world.ground(p.x,p.z),reduceMotion?0:time,walk,range>34);
    }
    result=new Float32Array(g.vertices);
    return result;
  };
}

function figure(g,p,base,time,walking,far){
  const scale=.91+(p.i%5)*.036;
  const shade=coats[p.i%coats.length], pants=[.23,.26,.27];
  const skin=[[.72,.53,.39],[.56,.37,.26],[.82,.65,.49]][p.i%3];
  const hair=[[.22,.18,.15],[.44,.34,.28],[.24,.20,.19]][p.i%3];
  const sin=Math.sin(p.yaw),cos=Math.cos(p.yaw), seated=p.role==='sit';
  const q=(x,y,z)=>[p.x+(x*cos-z*sin)*scale,base+y*scale,p.z+(x*sin+z*cos)*scale];
  const limb=(a,b,width,color)=>{
    a=q(...a); b=q(...b);
    const v=b.map((n,i)=>n-a[i]), length=Math.hypot(...v)||1, o=v.map(n=>n/length);
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const axis=Math.abs(o[1])>.92?[1,0,0]:[0,1,0];
    let u=cross(o,axis); const norm=Math.hypot(...u)||1;
    u=u.map(n=>n/norm); const w=cross(o,u);
    const ring=(p,i)=>p.map((n,j)=>n+width*scale*(u[j]*Math.cos(i*Math.PI/3)+w[j]*Math.sin(i*Math.PI/3)));
    for(let i=0;i<6;i++) g.quad(ring(a,i),ring(b,i),ring(b,i+1),ring(a,i+1),color);
  };
  const hip=seated?.56:.86, chest=hip+.48, head=chest+.26;
  const swing=walking?Math.sin(time*(4.9+p.i*.14)+p.i)*.19:0;
  limb([0,hip,0],[0,chest,0],.20,shade);
  limb([0,chest,0],[0,head-.10,0],.06,skin);
  const [hx,hy,hz]=q(0,head,0);
  g.cylinder(hx,hz,.116*scale,.211*scale,skin,hy-.115*scale,far?6:10);
  g.cylinder(hx,hz,.121*scale,.070*scale,hair,hy+.057*scale,far?6:10);
  if(!far){
    const [x,y,z]=q(0,head-.018,-.102);
    g.cylinder(x,z,.028*scale,.059*scale,skin,y-.02,6);
  }
  for(const side of [-1,1]){
    const x=side*.099;
    const knee=seated?[x,hip-.03,-.28]:[x,.44,swing*side*.78];
    const foot=seated?[x,.09,-.29]:[x,.075,swing*side];
    limb([x,hip,0],knee,.080,pants);
    limb(knee,foot,.069,pants);
    const [sx,sy,sz]=q(foot[0],foot[1],foot[2]-.04);
    g.box(sx,sz,.12*scale,.20*scale,.071*scale,[.22,.19,.17],sy-.045*scale);
    const handZ=seated?-.23:-swing*side+.045;
    const gesture=p.role==='work'?Math.sin(time*1.7+p.i)*.085:0;
    limb([side*.174,chest-.036,0],[side*.242,hip+.22,handZ*.5],.063,shade);
    limb([side*.242,hip+.22,handZ*.5],[side*.235,hip+.033+gesture,handZ],.047,skin);
  }
}
