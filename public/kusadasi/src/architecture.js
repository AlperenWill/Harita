import { buildings, streets, plaza } from './layout.js';

const plaster = [[.83,.70,.54],[.73,.50,.38],[.76,.63,.46],[.77,.74,.64],[.65,.65,.56],[.87,.77,.60]];
const stone = [.58,.52,.43];
const oak = [.37,.235,.144];
const iron = [.19,.23,.23];
const glass = [.24,.38,.42];
const trim = [.84,.77,.65];

export function architecture(g) {
  const { box, quad, triangle, slab, bench, sign, random, tint } = g;
  for (const street of streets) {
    if (street.court) continue;
    for (let i=1;i<street.points.length;i++) {
      const [x,z]=street.points[i-1], [nx,nz]=street.points[i];
      const len=Math.hypot(nx-x,nz-z), a=(nz-z)/len*street.width/2, b=(nx-x)/len*street.width/2;
      slab([[x-a,z+b],[x+a,z-b],[nx+a,nz-b],[nx-a,nz+b]],.017,0,stone);
    }
  }
  for (let x=19;x<76;x+=.65) {
    for(let row=0;row<10;row++){
      const z=-17+(row+.5)*.59;
      box(x+(row%2)*.25,z,.60,.55,.008,tint(stone,.91+random()*.21),.018);
    }
  }
  slab(plaza,.035,0,[.66,.61,.50]);
  for (const [x,z] of [[82,65],[89,61],[86,66]]) bench(x,z,true);
  g.planter(90,66,1.15);
  g.planter(80,59,.7);
  for (const [x,z] of [[17,-13],[75,-12],[75,51],[81,58]]) g.lamp(x,z);

  const points=[];
  for (const [i, b] of buildings.entries()) {
    const {x,z,width,depth,height,facing,shop} = b;
    const aligned=facing==='N'||facing==='S';
    const w=aligned?width:depth, d=aligned?depth:width;
    const forward={N:[0,-1],S:[0,1],W:[-1,0],E:[1,0]}[facing];
    const [fx,fz]=forward, ux=-fz, uz=fx;
    const position=(u,v,y)=>[x+ux*u+fx*v,y,z+uz*u+fz*v];
    const local=(u,v,a,b,h,c,y=0,solid=false)=>{
      const [wx,,wz]=position(u,v,y);
      const material=c===glass?8:c===oak?6:c===iron?7:0;
      box(wx,wz,aligned?a:b,aligned?b:a,h,c,y,solid,material);
    };
    const front=plaster[i%plaster.length], frame=shop?.accents??(i%2?oak:iron), face=d/2;
    const doorway=shop?1.5:1.1, doorHeight=shop?2.42:2.15;
    const sill=shop?.085:0;
    const level=2.8;
    const top=height;
    if (shop && Math.abs(x-47)<3) throw new Error('İşletme konumu avlu yoluyla çakışıyor.');
    if (shop) {
      local(0,-face+.15,w,.3,top,front,0,true);
      for(const u of [-w/2+.14,w/2-.14]) local(u,0,.28,d,top,front,0,true);
      g.surface(x-width/2+.14,x+width/2-.14,z-depth/2+.14,z+depth/2+.28,.085,.085,[.68,.60,.46]);
      local(0,0,w-.52,d-.44,.2,[.75,.66,.52],2.83);
      local(0,face-doorway*.15,w,.3,top-doorHeight,front,doorHeight,true);
      const windowWidth=(w-doorway)/2;
      for(const side of [-1,1]) {
        const u=side*(doorway/2+windowWidth/2);
        local(u,face-.10,windowWidth,.29,.79,stone,sill,true);
        for(const offset of [-windowWidth/2+.07,0,windowWidth/2-.07]) local(u+offset,face-.02,.095,.14,1.62,frame,.79,true);
        local(u,face-.10,windowWidth,.1,.10,frame,2.31);
        // Clear display openings have a protective rail and a real recess.
        local(u,face-.08,windowWidth,.10,.095,glass,1.56,true);
      }
      for(const u of [-doorway/2,doorway/2]) local(u,face+.01,.13,.23,doorHeight,trim,sill,true);
      local(0,face,.1+doorway,.28,.12,trim,doorHeight);
      interior(local,shop,w,d,i);
      if(i<3) {
        const [mx,,mz]=position(0,-face+.31,1.96);
        sign(mx,1.96,mz,Math.min(w-.9,3.9),.44,shop.menu,shop.accents,forward);
      }
      const [sx,,sz]=position(0,face+.15,2.56);
      sign(sx,2.56,sz,Math.min(w-.45,4.2),.43,shop.name,frame,forward);
      if (i===0) {
        const [ax,,az]=position(0,face+.62,2.65);
        box(ax,az,3.6,1.13,.14,frame,2.52);
        for(const u of [-1.62,1.62]) local(u,face+.42,.08,1.1,.12,iron,2.46);
        const [px,,pz]=position(-w/2+.54,face+.50,0);
        g.planter(px,pz,.53);
        for(const u of [1.1,2.35]) local(u,face+.62,.44,.42,.48,oak,0,true);
        local(1.73,face+.62,.59,.5,.085,oak,.68,true);
      }
      const [px,,pz]=position(0,.4,0);
      const seatOffset=i===0?.95:i===1?1.62:1.1;
      const [sxSeat,,szSeat]=position(-w/2+1.1,seatOffset-.69,0);
      const seat=(i===0||i===1||i===5)?{x:sxSeat,z:szSeat,yaw:Math.atan2(fx,-fz)}:null;
      if(i===5) local(-w/2+1.1,.41,.44,.43,.37,oak,.085,true);
      points.push({id:shop.id,x:px,z:pz,title:shop.name,text:`${shop.type}. ${shop.menu}.`,shop,seat});
    } else {
      local(0,0,w,d,top,front,0,true);
      local(0,face+.016,doorway,.12,doorHeight,trim);
      local(0,face+.10,doorway-.21,.09,doorHeight-.13,frame,.03);
      local(.33,face+.16,.065,.06,.07,iron,1.05);
      local(0,face+.2,doorway+.13,.36,.105,stone);
    }
    for(let floor=level+.30;floor<top-1;floor+=2.59) {
      for(let u=-w/2+1.13;u<w/2-.68;u+=i%3===1?2.33:1.86) {
        const span=i%3===0?.77:1.04;
        // Projecting stone reveal with metal or painted wood sash in front of the cavity.
        local(u,face+.11,span+.22,.22,1.42,trim,floor-.06);
        local(u,face+.23,span,.04,1.2,glass,floor+.06);
        local(u,face+.265,.045,.055,1.19,frame,floor+.06);
        local(u,face+.265,span,.055,.045,frame,floor+.62);
        local(u,face+.26,span+.33,.48,.12,stone,floor-.1);
        if(i%3===1) {
          local(u-span*.65,face+.27,.19,.10,1.16,frame,floor+.08);
          local(u+span*.65,face+.27,.19,.10,1.16,frame,floor+.08);
        }
      }
    }
    if (i%5===1 && w>5) {
      local(0,face+.32,2.35,.95,.13,stone,3.05);
      for(const u of [-.82,.82]) local(u,face+.33,.14,.48,.36,stone,2.72);
      for(let u=-1.05;u<=1.1;u+=.235) local(u,face+.73,.042,.042,.79,iron,3.15);
      local(0,face+.73,2.21,.055,.061,iron,3.91);
    }
    const roof=[.53,.28,.21];
    local(0,0,w+.4,d+.4,.24,i%3===0?oak:stone,top-.16);
    if(b.roof==='kiremit'){
      const l=-w/2-.25,r=w/2+.25, f=-face-.22,t=face+.22;
      const rise=(i%4===0?1.1:1.45);
      quad(position(l,f,top),position(l,t,top),position(0,t,top+rise),position(0,f,top+rise),roof);
      quad(position(0,f,top+rise),position(0,t,top+rise),position(r,t,top),position(r,f,top),roof);
      triangle(position(l,t,top),position(r,t,top),position(0,t,top+rise),front);
      triangle(position(r,f,top),position(l,f,top),position(0,f,top+rise),front);
    } else {
      for (const u of [-w/2,w/2]) local(u,0,.22,d+.2,.34,front,top);
    }
  }
  return points;

  function interior(place,shop,w,d,i) {
    const [vertical,width,depth]=[.86,Math.min(3.4,w-1),.73];
    const rear=-d/2+.9;
    const textile=[[.63,.34,.26],[.61,.48,.34],[.31,.48,.46],[.75,.67,.50]];
    const product=(u,v,y,k)=>place(u,v,.17+(k%3)*.04,.15,.16+(k%4)*.05,textile[k%4],y);
    const counter=(u,v,a,b)=> {
      place(u,v,a,b,vertical,shop.accents,.085,true);
      place(u,v,a+.1,b+.1,.07,oak,vertical+.085);
    };
    if (i<3) {
      counter(0,rear,width,depth);
      for(let u=-width/2+.2,k=0;u<width/2;u+=.28,k++) product(u,rear,.99,k+i);
      place(0,rear-.36,width,.13,.3,trim,1.32);
      if(i===2) {
        place(0,rear,width,.43,.09,glass,1.25);
        place(0,rear+.22,width,.04,.24,glass,1.03);
      }
      if(i<2) {
        for(const side of [-1,1]){
          for(const v of [-1.8,-.55,.7,1.95]){
            const u=side*(w/2-.20);
            place(u,v,.066,.62,.48,oak,1.53);
            place(u-side*.049,v,.034,.51,.37,textile[(i+Math.floor(v+2))%4],1.58);
            place(u-side*.072,v-.05,.02,.25,.211,trim,1.64);
          }
        }
        for(const u of [-w/2+1.1,w/2-1.1]){
          for(const v of i===0?[.95]:[-.75,1.62]){
            place(u,v,.76,.69,.1,i===0?oak:[.77,.71,.57],.76,true);
            place(u,v,.15,.16,.67,iron,.09);
            for(const offset of [-.69,.69]) {
              place(u,v+offset,.42,.39,.075,oak,.49,true);
              place(u,v+offset*1.23,.42,.075,.35,oak,.55);
            }
            product(u,v,.86,i);
          }
        }
      }
    } else {
      counter(-w/2+1.1,rear,1.43,.72);
      for(const side of [-1,1]) {
        const u=side*(w/2-.46);
        for(const level of [.37,.85,1.32,1.76]){
          if(i===4 && level!==.37 && level!==1.76) continue;
          place(u,-.35,.45,3.4,.075,oak,level,true);
          for(let k=0;k<12;k++) product(u,-1.85+k*.25,level+.08,k+i);
        }
        if(i===4) {
          for(let k=0;k<9;k++) place(u,-1.65+k*.29,.24,.13,.63,textile[k%4],.86);
          place(u,-.35,.07,3.2,.07,iron,1.54);
        }
      }
      if(i===5) {
        place(1.45,1.1,.65,1.18,.09,oak,.76,true);
        for(let k=0;k<4;k++) product(1.45,.8+k*.2,.85,k);
      }
    }
    const lamps=i<3?[-1.29,1.25]:[0];
    for(const u of lamps){
      place(u,-.25,.04,.04,.28,iron,2.53);
      place(u,-.25,.36,.36,.10,[.72,.53,.32],2.45);
      place(u,-.25,.27,.27,.085,[.98,.79,.46],2.42);
    }
  }
}
